import { LuArrowRight, LuCalendar, LuClock, LuMapPin, LuUsers } from 'react-icons/lu'
import WordReveal from '../components/anim/WordReveal.jsx'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Section from '../components/Section.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { WHY } from '../content/copy.js'
import { CLUB } from '../content/site.js'

export default function Why({ onNavigate }) {
  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <Section id="about" tone="dark">
      <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.9fr]">
        <div>
          <Reveal>
            <SectionHeading kicker="About the Summit" title={`${WHY.titleStart} ${WHY.titleCircled}`} />
          </Reveal>

          <WordReveal
            text={WHY.intro}
            className="mt-6 text-xl font-medium leading-relaxed text-cream sm:text-2xl"
          />

          <ul className="stagger mt-10 grid gap-5 sm:grid-cols-3">
            {WHY.items.map(({ title, text, icon: Icon }, i) => (
              <Reveal as="li" key={title} delay={i * 100}>
                <PaperCard surface="dark" className="h-full" innerClassName="p-5">
                  <Icon aria-hidden="true" className="size-7 text-blue-light" />
                  <h3 className="mt-3 font-sans text-lg font-bold text-cream">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-cream">{text}</p>
                </PaperCard>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right Bento Info Card */}
        <Reveal delay={140}>
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-light">
              Essential Event Info
            </p>
            <h3 className="mt-2 font-sans text-2xl font-black text-cream">Quick Overview</h3>

            <dl className="mt-6 space-y-5 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <LuMapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ember" />
                <div>
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-muted-cream">Location</dt>
                  <dd className="mt-0.5 font-semibold text-cream">{CLUB.college}</dd>
                  <dd className="text-xs text-muted-cream">Main Auditorium, Arts Wing &amp; Open Amphitheater</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LuClock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-blue-light" />
                <div>
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-muted-cream">Dates &amp; Hours</dt>
                  <dd className="mt-0.5 font-semibold text-cream">Nov 14–16, 2026</dd>
                  <dd className="text-xs text-muted-cream">9:30 AM – 9:30 PM IST · Three full days live</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LuUsers aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-green-light" />
                <div>
                  <dt className="font-mono text-xs font-bold uppercase tracking-wider text-muted-cream">Who Should Attend</dt>
                  <dd className="mt-0.5 font-semibold text-cream">Free Open Pass · All Backgrounds</dd>
                  <dd className="text-xs text-muted-cream">Students, engineers, designers, artists &amp; guests</dd>
                </div>
              </div>
            </dl>

            <blockquote className="mt-6 rounded-xl border border-white/10 bg-dark/60 p-4 text-sm italic text-muted-cream">
              &ldquo;{WHY.quote.text}&rdquo;
              <footer className="mt-1.5 text-xs font-semibold not-italic text-blue-light">— {WHY.quote.cite}</footer>
            </blockquote>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#events" onClick={(e) => go(e, '#events')} className="btn btn-red btn-sm">
                <LuCalendar aria-hidden="true" className="size-4" />
                Full Schedule
                <LuArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#/contact" onClick={(e) => go(e, '#/contact')} className="btn btn-blue btn-sm">
                Get Free Pass
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
