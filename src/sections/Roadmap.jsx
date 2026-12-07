import { useState } from 'react'
import { LuArrowRight, LuCalendar, LuClock, LuImages, LuMapPin, LuSparkles, LuTicket, LuTrophy, LuUsers } from 'react-icons/lu'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Timeline from '../components/Timeline.jsx'
import { PILLARS, ROADMAP } from '../content/copy.js'
import { EVENTS } from '../content/events.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'

const defaultFeaturedIndex = Math.max(
  0,
  EVENTS.findIndex((e) => e.featured),
)

export default function Roadmap({ onNavigate }) {
  const [selectedIdx, setSelectedIdx] = useState(defaultFeaturedIndex)
  const selected = EVENTS[selectedIdx] ?? EVENTS[0]
  const SelectedIcon = selected.icon

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <Section id="events" tone="cream">
      <Reveal>
        <SectionHeading
          kicker={ROADMAP.kicker}
          title={ROADMAP.title}
          intro="Complete schedule across November 14–16, 2026. Select any session below to inspect venue, schedule, prizes, and register directly."
        />
      </Reveal>

      <Timeline events={EVENTS} youAreHere={ROADMAP.youAreHere} className="mt-12" />

      <Reveal delay={100} className="mt-16">
        <div role="tablist" aria-label="Select event details" className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {EVENTS.map((ev, i) => {
            const active = i === selectedIdx
            return (
              <button
                key={ev.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIdx(i)}
                className={cn(
                  'rounded-xl border p-3.5 text-left transition-all',
                  active
                    ? 'border-blue bg-dark text-cream shadow-md'
                    : 'border-ink/10 bg-paper-light text-ink hover:border-blue hover:-translate-y-0.5',
                )}
              >
                <span className={cn('block font-mono text-[0.7rem] font-bold uppercase tracking-wider', active ? 'text-blue-light' : 'text-blue')}>
                  {ev.week_or_date}
                </span>
                <span className="mt-1 block text-sm font-bold leading-snug">{ev.title}</span>
              </button>
            )
          })}
        </div>

        <PaperCard surface="paper" className="mt-6" innerClassName="p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue text-cream">
                  <SelectedIcon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-bright px-3 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wider text-cream">
                    <LuSparkles aria-hidden="true" className="size-3" />
                    {selected.status}
                  </span>
                  <h3 className="mt-1 font-sans text-2xl font-black tracking-tight text-ink sm:text-3xl">
                    {selected.title}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-base leading-relaxed text-muted">{selected.description}</p>

              {selected.pillars?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selected.pillars.map((key) => {
                    const p = PILLARS[key]
                    if (!p) return null
                    const Icon = p.icon
                    return (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-cream px-3 py-1 text-xs font-semibold text-ink"
                      >
                        <Icon aria-hidden="true" className={accent(p.color).text} />
                        {p.label}
                      </span>
                    )
                  })}
                </div>
              )}

              <h4 className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-blue">
                Session Highlights
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`#/contact?event=${encodeURIComponent(selected.title)}`}
                  onClick={(e) => go(e, `#/contact?event=${encodeURIComponent(selected.title)}`)}
                  className="btn btn-red"
                >
                  Register / Ask About This Event
                  <LuArrowRight aria-hidden="true" className="size-4" />
                </a>
                <a href="#/gallery" onClick={(e) => go(e, '#/gallery')} className="btn btn-dark">
                  <LuImages aria-hidden="true" className="size-4" />
                  See Photos &amp; Videos
                </a>
              </div>
            </div>

            <dl className="grid content-start gap-4 rounded-xl border border-ink/10 bg-cream p-5 text-sm">
              <div className="flex items-start gap-3">
                <LuCalendar aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-bright" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Date</dt>
                  <dd className="font-semibold text-ink">{selected.dateLabel}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuClock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Schedule</dt>
                  <dd className="font-semibold text-ink">{selected.time}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuMapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Venue</dt>
                  <dd className="font-semibold text-ink">{selected.venue}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuUsers aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-purple" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Format</dt>
                  <dd className="font-semibold text-ink">{selected.format}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuTicket aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Entry</dt>
                  <dd className="font-semibold text-ink">{selected.entry}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LuTrophy aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-bright" />
                <div>
                  <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-wider text-muted">Awards &amp; Perks</dt>
                  <dd className="font-semibold text-ink">{selected.prizeOrOutcome}</dd>
                </div>
              </div>
            </dl>
          </div>
        </PaperCard>
      </Reveal>
    </Section>
  )
}
