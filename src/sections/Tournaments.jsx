import { Fragment } from 'react'
import SlideInWords from '../components/anim/SlideInWords.jsx'
import GenreSelect from '../components/GenreSelect.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { TOURNAMENTS } from '../content/copy.js'
import { EVENT_ZONES } from '../content/games.js'

export default function Tournaments() {
  const { title, icon: Icon, stages } = TOURNAMENTS.format
  return (
    <Section id="play" tone="cream">
      <Reveal>
        <SectionHeading
          kicker={TOURNAMENTS.kicker}
          title={<SlideInWords text={TOURNAMENTS.title} />}
          note="15 Interactive Zones"
          intro={TOURNAMENTS.intro}
          wide
        />
      </Reveal>

      <Reveal delay={100} className="mt-10">
        <GenreSelect genres={EVENT_ZONES} labels={TOURNAMENTS.select} />
      </Reveal>

      <Reveal delay={140} className="mt-10">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-5 rounded-2xl border border-ink/10 bg-paper-light p-6 shadow-sm sm:flex-row sm:items-center sm:px-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-bright text-cream">
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-red-bright">{title}</h3>
            <p className="mt-1 font-sans text-lg font-bold text-ink">
              {stages.map((stage, i) => (
                <Fragment key={stage}>
                  {i > 0 && <span aria-hidden="true" className="mx-2 text-blue">→</span>}
                  {stage}
                </Fragment>
              ))}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
