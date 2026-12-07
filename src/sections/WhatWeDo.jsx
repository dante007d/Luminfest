import RollText from '../components/anim/RollText.jsx'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { WHAT_WE_DO } from '../content/copy.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'

export default function WhatWeDo() {
  const cards = WHAT_WE_DO.cards

  return (
    <Section id="pillars" tone="cream">
      <Reveal>
        <SectionHeading
          kicker={WHAT_WE_DO.kicker}
          title={WHAT_WE_DO.title}
          intro="Four distinct festival tracks running simultaneously across our auditorium, innovation labs, art wing, and open amphitheater."
          align="center"
        />
      </Reveal>

      <ul className="stagger mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card, i) => {
          const a = accent(card.color)
          const Icon = card.icon
          return (
            <Reveal as="li" key={card.title} delay={i * 90} className="h-full">
              <PaperCard surface="paper" className="group h-full" innerClassName="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className={cn('flex size-12 items-center justify-center rounded-xl text-2xl', a.bg, a.on)}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={cn('rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider', a.bg, a.on)}>
                    {card.tag}
                  </span>
                </div>

                <h3 className={cn('mt-6 font-sans text-2xl font-black tracking-tight', a.text)}>
                  <RollText text={card.title} />
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{card.text}</p>
                <p className="mt-5 border-t border-ink/10 pt-3 font-mono text-xs font-semibold text-muted">
                  TRACK 0{i + 1}
                </p>
              </PaperCard>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
