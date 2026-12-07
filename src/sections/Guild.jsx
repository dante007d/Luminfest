import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { GUILD, HOUSE_RULES } from '../content/copy.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'

export default function Guild() {
  return (
    <Section id="guild" tone="dark">
      <Reveal>
        <SectionHeading kicker={GUILD.kicker} title={GUILD.title} intro={GUILD.intro} align="center" />
      </Reveal>

      <ul className="stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {GUILD.roles.map((role, i) => {
          const Icon = role.icon
          const a = accent(role.color)
          return (
            <Reveal as="li" key={role.title} delay={i * 90}>
              <PaperCard surface="dark" className="h-full" innerClassName="flex h-full flex-col">
                <span className={cn('flex size-12 items-center justify-center rounded-xl text-2xl', a.bg, a.on)}>
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-sans text-lg font-bold text-cream">{role.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-cream">{role.text}</p>
              </PaperCard>
            </Reveal>
          )
        })}
      </ul>

      {/* Clean Festival Guidelines Bento Bar */}
      <Reveal delay={160} className="mt-14">
        <div className="rounded-2xl border border-white/10 bg-dark-panel/80 p-6 sm:p-8">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-light">
            {HOUSE_RULES.kicker}
          </p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOUSE_RULES.rules.map((rule, i) => {
              const Icon = rule.icon
              return (
                <li key={rule.text} className="flex items-start gap-3 text-sm text-muted-cream">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-light">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase text-cream">Rule 0{i + 1}</p>
                    <p className="mt-1 leading-relaxed">{rule.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
