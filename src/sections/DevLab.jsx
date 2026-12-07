import { motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LuArrowRight, LuImages } from 'react-icons/lu'
import CodeEditor from '../components/CodeEditor.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { DEV_LAB } from '../content/copy.js'
import { cn } from '../lib/cn.js'
import { useHydrated } from '../lib/useHydrated.js'
import { usePauseOffscreen } from '../lib/usePauseOffscreen.js'

const CONSOLE_TONES = {
  info: 'text-muted-cream',
  warn: 'text-gold-light',
  ok: 'text-green-light',
}

const PREVIEW_SHOTS = [
  { src: 'gallery/light-pavilion.webp', title: 'Light Pavilion Tunnel' },
  { src: 'gallery/design-sprint-table.webp', title: '24h Innovation Sprint' },
  { src: 'gallery/photo-gallery-wall.webp', title: 'Art & Poster Exhibition' },
]

export default function DevLab({ onNavigate }) {
  const hydrated = useHydrated()
  const [codeDone, setCodeDone] = useState(false)
  const [lines, setLines] = useState(0)
  const onDone = useCallback(() => setCodeDone(true), [])

  useEffect(() => {
    if (!codeDone) return undefined
    const id = setInterval(() => {
      setLines((n) => {
        if (n >= DEV_LAB.console.length) {
          clearInterval(id)
          return n
        }
        return n + 1
      })
    }, 550)
    return () => clearInterval(id)
  }, [codeDone])

  const shownLines = hydrated ? lines : DEV_LAB.console.length

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <Section id={DEV_LAB.id} tone="dark">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <Reveal>
          <SectionHeading kicker={DEV_LAB.kicker} title={DEV_LAB.title} intro={DEV_LAB.intro} />
        </Reveal>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a href="#/gallery" onClick={(e) => go(e, '#/gallery')} className="btn btn-blue">
            <LuImages aria-hidden="true" className="size-4" />
            Explore Full Media Gallery
            <LuArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.85fr]">
        <Reveal delay={80}>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#090e1a] shadow-2xl">
            <div className="flex items-center gap-3 border-b border-white/10 bg-dark-panel px-4 py-3">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-red-bright" />
                <span className="size-2.5 rounded-full bg-gold" />
                <span className="size-2.5 rounded-full bg-green" />
              </span>
              <span className="rounded-md bg-dark px-2.5 py-0.5 font-mono text-xs text-cream">{DEV_LAB.file}</span>
              <span className="ml-auto flex items-center gap-1.5 rounded-full bg-green px-2.5 py-0.5 font-mono text-[0.7rem] font-bold text-cream">
                ● 60 Hz Synced
              </span>
            </div>

            <div className="grid md:grid-cols-[1.2fr_1fr]">
              <CodeEditor code={DEV_LAB.code} onDone={onDone} className="px-4 py-5" />
              <StagePreview />
            </div>

            <div className="border-t border-white/10 bg-dark-panel px-4 py-3 font-mono text-xs leading-6">
              <ul className="min-h-[5.5rem]" aria-live="off">
                {DEV_LAB.console.slice(0, shownLines).map((line) => (
                  <motion.li
                    key={line.text}
                    initial={hydrated ? { opacity: 0, x: -8 } : false}
                    animate={{ opacity: 1, x: 0 }}
                    className={CONSOLE_TONES[line.tone]}
                  >
                    <span aria-hidden="true" className="mr-2 text-muted-cream/60">
                      &gt;
                    </span>
                    {line.text}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Right: Quick Gallery Previews linking straight to GalleryPage */}
        <Reveal delay={160} className="grid gap-4">
          {PREVIEW_SHOTS.map((shot) => (
            <a
              key={shot.src}
              href="#/gallery"
              onClick={(e) => go(e, '#/gallery')}
              className="group flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-dark-panel/85 p-3 transition-all hover:-translate-y-0.5 hover:border-blue-light/50"
            >
              <img
                src={shot.src}
                alt={shot.title}
                loading="lazy"
                className="h-20 w-32 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-blue-light">
                  Gallery Highlight
                </p>
                <p className="mt-0.5 truncate font-sans text-base font-bold text-cream">{shot.title}</p>
                <p className="mt-0.5 text-xs text-muted-cream">Click to maximize in Gallery →</p>
              </div>
            </a>
          ))}
        </Reveal>
      </div>
    </Section>
  )
}

function StagePreview() {
  const ref = useRef(null)
  usePauseOffscreen(ref)
  return (
    <div ref={ref} className="relative border-t border-white/10 bg-[#050811] p-3 md:border-l md:border-t-0">
      <div
        role="img"
        aria-label="Live stage light equalizer and beacon preview"
        className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[linear-gradient(#0b1120,#1e1b4b_70%,#311035)]"
      >
        {[
          [14, 18],
          [30, 32],
          [50, 14],
          [70, 24],
          [86, 16],
        ].map(([x, y], i) => (
          <span
            key={i}
            className="twinkle absolute size-1.5 rounded-full bg-blue-light shadow-[0_0_8px_#22d3ee]"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.3}s` }}
          />
        ))}
        <span className="coin-spin absolute left-1/2 top-[30%] size-9 -translate-x-1/2 rotate-45 rounded-md border-2 border-blue-light bg-purple/60 shadow-[0_0_24px_rgb(34_211_238/0.55)]" />
        <div className="absolute inset-x-4 bottom-8 flex items-end justify-between gap-1.5">
          {[42, 74, 38, 86, 58, 90, 52, 76, 44, 70].map((h, i) => (
            <span
              key={i}
              className={cn(
                'bar-pulse flex-1 rounded-t-sm',
                i % 3 === 0 ? 'bg-ember' : i % 3 === 1 ? 'bg-blue-light' : 'bg-gold-light',
              )}
              style={{ height: `${h * 0.6}px`, animationDelay: `${i * 0.14}s` }}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-7 border-t border-blue-light/40 bg-dark-panel" />
        <span className="absolute left-2.5 top-2 font-mono text-[0.65rem] text-blue-light">DMX · LIVE</span>
      </div>
    </div>
  )
}
