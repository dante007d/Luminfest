import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  LuArrowRight,
  LuAward,
  LuCpu,
  LuFlame,
  LuMic,
  LuMusic,
  LuPalette,
  LuRotateCcw,
  LuSparkles,
  LuVolume2,
  LuVolumeX,
  LuZap,
} from 'react-icons/lu'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe.js'

const TIERS = [
  { minScore: 0, title: 'Early Bird', perk: 'All-Day Pavilion Badge', color: 'green' },
  { minScore: 120, title: 'Spotlight Guest', perk: 'Priority Lab Seat', color: 'blue' },
  { minScore: 300, title: 'Stage VIP', perk: 'Backstage Media Tour', color: 'red' },
  { minScore: 550, title: 'Creative Luminary', perk: 'Front-Row Concert Access', color: 'gold' },
  { minScore: 850, title: 'Festival Legend', perk: 'All-Access Prism Pass', color: 'purple' },
]

const PASS_TRACKS = [
  { id: 'play', label: 'Keynotes & Stage', icon: LuMic, color: 'red' },
  { id: 'build', label: 'Innovation Labs', icon: LuCpu, color: 'blue' },
  { id: 'create', label: 'Visual Arts Expo', icon: LuPalette, color: 'gold' },
  { id: 'jam', label: 'Night Concerts', icon: LuMusic, color: 'purple' },
]

const MOTTOS = [
  'Stay curious, build bold.',
  'See you under the lights!',
  'Design. Prototype. Share.',
  'Here for the night show.',
]

function playCueSound(kind) {
  if (typeof window === 'undefined') return
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  try {
    const ctx = new AudioCtx()
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    if (kind === 'perfect') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(523.25, now)
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.16)
      gain.gain.setValueAtTime(0.16, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4)
    } else if (kind === 'good') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(392, now)
      osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.12)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
    } else {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(196, now)
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.15)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
    }

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.42)
    setTimeout(() => ctx.close().catch(() => {}), 480)
  } catch {
    // Ignore blocked audio contexts
  }
}

const STORAGE_KEY = 'luminafest_stage_pass'
const DEFAULT_PASS = {
  score: 0,
  bestCombo: 0,
  guestName: 'Alex Rivera',
  trackId: 'build',
  motto: MOTTOS[0],
}

const listeners = new Set()
let cachedRaw = null
let cachedPass = DEFAULT_PASS

function getPassSnapshot() {
  if (typeof window === 'undefined') return DEFAULT_PASS
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_PASS
    if (raw !== cachedRaw) {
      cachedRaw = raw
      const parsed = JSON.parse(raw)
      cachedPass = {
        score: typeof parsed?.score === 'number' ? parsed.score : 0,
        bestCombo: typeof parsed?.bestCombo === 'number' ? parsed.bestCombo : 0,
        guestName: typeof parsed?.guestName === 'string' ? parsed.guestName : 'Alex Rivera',
        trackId: typeof parsed?.trackId === 'string' ? parsed.trackId : 'build',
        motto: typeof parsed?.motto === 'string' ? parsed.motto : MOTTOS[0],
      }
    }
    return cachedPass
  } catch {
    return DEFAULT_PASS
  }
}

function getServerPassSnapshot() {
  return DEFAULT_PASS
}

function subscribePass(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function updatePassState(updater) {
  const prev = getPassSnapshot()
  const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }
  cachedPass = next
  const raw = JSON.stringify(next)
  cachedRaw = raw
  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, raw)
    } catch {
      // Ignore storage errors
    }
  }
  listeners.forEach((fn) => fn())
}

export default function ForgePlayground({ onNavigate }) {
  const reduce = useReducedMotionSafe()
  const state = useSyncExternalStore(subscribePass, getPassSnapshot, getServerPassSnapshot)
  const { score, bestCombo, guestName, trackId, motto } = state
  const selectedTrack = PASS_TRACKS.find((t) => t.id === trackId) ?? PASS_TRACKS[1]

  const [active, setActive] = useState(true)
  const [soundOn, setSoundOn] = useState(false)
  const [combo, setCombo] = useState(0)
  const [feedback, setFeedback] = useState('Tap Drop Cue right when the spotlight hits the golden beat window!')
  const [sparks, setSparks] = useState([])
  const [cursorPos, setCursorPos] = useState(50)
  const [targetCenter, setTargetCenter] = useState(50)

  const posRef = useRef(50)
  const dirRef = useRef(1)
  const sparkIdRef = useRef(0)

  useEffect(() => {
    if (!active || reduce) return undefined
    let raf = 0
    let last = performance.now()
    const speed = 88 + Math.min(72, combo * 8)

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      let next = posRef.current + dirRef.current * speed * dt
      if (next >= 96) {
        next = 96
        dirRef.current = -1
      } else if (next <= 4) {
        next = 4
        dirRef.current = 1
      }
      posRef.current = next
      setCursorPos(next)
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, reduce, combo])

  const tier = useMemo(() => {
    let current = TIERS[0]
    for (const r of TIERS) {
      if (score >= r.minScore) current = r
    }
    return current
  }, [score])

  const spawnSparks = useCallback((count) => {
    const batch = Array.from({ length: count }, (_, i) => {
      const id = ++sparkIdRef.current
      const angle = ((i / count) * 180 - 90) * (Math.PI / 180)
      const dist = 36 + ((id * 17) % 44)
      return {
        id,
        dx: `${Math.round(Math.sin(angle) * dist)}px`,
        dy: `${Math.round(-Math.abs(Math.cos(angle)) * dist - 14)}px`,
        gold: i % 2 === 0,
      }
    })
    setSparks(batch)
    setTimeout(() => setSparks([]), 520)
  }, [])

  const dropCue = useCallback(() => {
    const dist = reduce ? 0 : Math.abs(posRef.current - targetCenter)
    if (dist <= 7) {
      const nextCombo = combo + 1
      const gained = 80 + nextCombo * 20
      updatePassState((prev) => ({
        ...prev,
        score: prev.score + gained,
        bestCombo: Math.max(prev.bestCombo, nextCombo),
      }))
      setCombo(nextCombo)
      setFeedback(`PERFECT CUE! +${gained} Hype (${nextCombo}x streak)`)
      spawnSparks(12)
      if (soundOn) playCueSound('perfect')
      setTargetCenter(22 + ((Math.round(posRef.current * 7) + nextCombo * 19) % 56))
    } else if (dist <= 16) {
      const gained = 40
      const nextCombo = combo + 1
      updatePassState((prev) => ({
        ...prev,
        score: prev.score + gained,
        bestCombo: Math.max(prev.bestCombo, nextCombo),
      }))
      setCombo(nextCombo)
      setFeedback(`On beat! +${gained} Hype — aim closer to the center!`)
      spawnSparks(6)
      if (soundOn) playCueSound('good')
    } else {
      setCombo(0)
      setFeedback('Off beat! Wait for the spotlight needle to cross the gold zone.')
      if (soundOn) playCueSound('miss')
    }
  }, [combo, reduce, soundOn, spawnSparks, targetCenter])

  const resetStudio = () => {
    updatePassState((prev) => ({ ...prev, score: 0 }))
    setCombo(0)
    setTargetCenter(50)
    setFeedback('Stage reset. Drop the lighting cue right on beat!')
  }

  const serialCode = useMemo(() => {
    const clean = (guestName || 'PASS').replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, 4) || 'LUM'
    return `LUM-${clean}-${String(score).padStart(4, '0')}`
  }, [guestName, score])

  const passSummary = `${serialCode} · ${guestName || 'Guest'} · ${selectedTrack.label} · ${tier.title} (${score} pts)`

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  const TrackIcon = selectedTrack.icon
  const tierAccent = accent(tier.color)
  const trackAccent = accent(selectedTrack.color)

  return (
    <Section id="forge" tone="cream">
      <Reveal>
        <SectionHeading
          kicker="Interactive Experience · Stage Cue Studio"
          title="Drop the Light Cue & Mint Your Pass"
          intro="Play the live stage cue game below to unlock pass tiers, customize your sleek digital badge, and attach it straight to your registration."
        />
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:items-start">
        {/* LEFT: Dark Slate Interactive Console */}
        <Reveal delay={80}>
          <div className="overflow-hidden rounded-2xl border border-ink/15 bg-dark p-6 text-cream shadow-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-blue-light/15 text-blue-light">
                  <LuSparkles aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-bold text-cream">Stage Cue Rhythm Board</h3>
                  <p className="font-mono text-xs text-muted-cream">
                    Tier: <span className="text-gold-light">{tier.title}</span> · {tier.perk}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSoundOn((s) => !s)}
                  aria-pressed={soundOn}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-dark-panel px-2.5 py-1.5 font-mono text-xs font-semibold text-muted-cream hover:border-blue-light hover:text-cream"
                >
                  {soundOn ? <LuVolume2 aria-hidden="true" className="size-3.5 text-gold-light" /> : <LuVolumeX aria-hidden="true" className="size-3.5" />}
                  {soundOn ? 'Chime On' : 'Chime Off'}
                </button>
                <button
                  type="button"
                  onClick={() => setActive((a) => !a)}
                  className="rounded-lg border border-white/15 bg-dark-panel px-2.5 py-1.5 font-mono text-xs font-semibold text-muted-cream hover:text-cream"
                >
                  {active ? 'Pause' : 'Resume'}
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-dark-panel p-3.5">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-muted-cream">Stage Score</p>
                <p className="mt-1 font-sans text-3xl font-black text-gold-light">{score}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-dark-panel p-3.5">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-muted-cream">Live Streak</p>
                <p className="mt-1 font-sans text-3xl font-black text-ember">{combo}x</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-dark-panel p-3.5">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-widest text-muted-cream">Best Streak</p>
                <p className="mt-1 font-sans text-3xl font-black text-blue-light">{bestCombo}x</p>
              </div>
            </div>

            <div className="relative mt-6 flex h-32 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050811]">
              {sparks.map((s) => (
                <span
                  key={s.id}
                  aria-hidden="true"
                  style={{ '--sx': s.dx, '--sy': s.dy }}
                  className={cn(
                    'forge-spark pointer-events-none absolute top-1/2 left-1/2 size-2.5 rounded-full',
                    s.gold ? 'bg-gold-light' : 'bg-blue-light',
                  )}
                />
              ))}
              <LuZap
                aria-hidden="true"
                className={cn(
                  'relative size-14 transition-transform duration-150',
                  combo > 0 ? 'scale-110 text-gold-light' : 'text-blue-light',
                )}
              />
              <p role="status" className="mt-2 px-3 text-center font-mono text-xs text-cream">
                {feedback}
              </p>
            </div>

            <div className="mt-6">
              <div className="flex justify-between font-mono text-xs text-muted-cream">
                <span>EARLY</span>
                <span className="text-gold-light">BEAT WINDOW</span>
                <span>LATE</span>
              </div>
              <div
                aria-label="Spotlight cue timing gauge"
                className="relative mt-2 h-8 overflow-hidden rounded-full border border-white/20 bg-dark-panel"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 bg-blue-light/25"
                  style={{ left: `${Math.max(0, targetCenter - 16)}%`, width: '32%' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 border-x-2 border-gold-light bg-gold/45"
                  style={{ left: `${Math.max(0, targetCenter - 7)}%`, width: '14%' }}
                />
                {!reduce && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_#ffffff]"
                    style={{ left: `${cursorPos}%` }}
                  />
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={dropCue} className="btn btn-red flex-1 sm:flex-none">
                <LuSparkles aria-hidden="true" className="size-4" />
                {reduce ? 'Drop Light Cue (+Pts)' : 'DROP THE CUE!'}
              </button>

              <button type="button" onClick={resetStudio} className="btn btn-dark btn-sm">
                <LuRotateCcw aria-hidden="true" className="size-4" />
                Reset
              </button>
            </div>
          </div>
        </Reveal>

        {/* RIGHT: Digital Event Pass Customizer */}
        <Reveal delay={140}>
          <PaperCard surface="paper" innerClassName="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue">
                  LuminaFest 2026 Digital Badge
                </p>
                <h3 className="mt-1 font-sans text-2xl font-black text-ink">{guestName || 'Guest Attendee'}</h3>
                <p className="mt-0.5 font-mono text-xs text-muted">{serialCode}</p>
              </div>
              <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-xl text-xl', trackAccent.bg, trackAccent.on)}>
                <TrackIcon aria-hidden="true" />
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className={cn('rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider', tierAccent.bg, tierAccent.on)}>
                <LuFlame aria-hidden="true" className="mr-1 inline size-3.5" />
                {tier.title}
              </span>
              <span className="rounded-full border border-ink/10 bg-cream px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                <LuAward aria-hidden="true" className="mr-1 inline size-3.5 text-red-bright" />
                {selectedTrack.label}
              </span>
            </div>

            <p className="mt-4 rounded-xl border border-ink/10 bg-cream p-3.5 text-sm font-medium italic text-ink">
              &ldquo;{motto}&rdquo;
            </p>
            <p className="mt-2 font-mono text-xs text-muted">
              Unlocked Perk: <span className="font-semibold text-ink">{tier.perk}</span> · {score} pts
            </p>

            <div className="mt-5 space-y-4 border-t border-ink/10 pt-5">
              <div>
                <label htmlFor="fg-tag" className="block font-mono text-xs font-bold uppercase tracking-wider text-muted">
                  Your Name on the Badge
                </label>
                <input
                  id="fg-tag"
                  type="text"
                  maxLength={24}
                  value={guestName}
                  onChange={(e) => updatePassState({ guestName: e.target.value })}
                  placeholder="Enter your name..."
                  className="mt-1.5 w-full rounded-xl border border-cream-panel bg-cream/70 px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-blue focus:outline-none"
                />
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted">Preferred Track</p>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {PASS_TRACKS.map((trk) => {
                    const activeCls = trk.id === selectedTrack.id
                    return (
                      <button
                        key={trk.id}
                        type="button"
                        onClick={() => updatePassState({ trackId: trk.id })}
                        className={cn(
                          'rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors',
                          activeCls
                            ? 'border-blue bg-blue text-cream'
                            : 'border-ink/10 bg-cream text-ink hover:border-blue',
                        )}
                      >
                        {trk.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted">Badge Motto</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {MOTTOS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => updatePassState({ motto: m })}
                      className={cn(
                        'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        motto === m
                          ? 'border-ink bg-ink text-cream'
                          : 'border-ink/10 bg-cream text-ink hover:border-ink',
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href={`#/contact?track=${selectedTrack.id}&pass=${encodeURIComponent(passSummary)}`}
                onClick={(e) =>
                  go(e, `#/contact?track=${selectedTrack.id}&pass=${encodeURIComponent(passSummary)}`)
                }
                className="btn btn-red w-full"
              >
                <LuSparkles aria-hidden="true" className="size-4" />
                Attach Stage Pass to Contact Form
                <LuArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </PaperCard>
        </Reveal>
      </div>
    </Section>
  )
}
