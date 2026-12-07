import { LuArrowRight, LuArrowUp, LuImages, LuMail } from 'react-icons/lu'
import ScrambleText from '../components/anim/ScrambleText.jsx'
import SlideInWords from '../components/anim/SlideInWords.jsx'
import WordReveal from '../components/anim/WordReveal.jsx'
import Container from '../components/Container.jsx'
import { FINALE } from '../content/copy.js'
import { CLUB } from '../content/site.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'
import { SectionContext } from '../lib/section.js'

export default function Finale({ onNavigate }) {
  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <SectionContext value={{ id: 'finale', tone: 'dark' }}>
      <section
        id="finale"
        aria-labelledby="finale-title"
        className="tone-dark bg-dark bg-grid-dark relative isolate overflow-x-clip py-24 text-center text-muted-cream sm:py-32"
      >
        <Container>
          <p className="kicker text-blue-light">
            <ScrambleText text={FINALE.kicker} />
          </p>

          <div className="mt-5 [perspective:900px]">
            <h2
              id="finale-title"
              className="stand-up bg-gradient-to-r from-cream via-blue-light to-purple-light bg-clip-text font-sans text-[clamp(2.8rem,11vw,8.5rem)] font-black leading-none tracking-tight text-transparent"
            >
              {CLUB.name.toUpperCase()}
            </h2>
          </div>
          <p className="mt-3 font-mono text-sm font-bold uppercase tracking-[0.28em] text-muted-cream">
            {CLUB.subtitle}
          </p>

          <p className="mt-10 flex flex-wrap items-baseline justify-center gap-x-6 gap-y-2 font-sans text-3xl font-black tracking-tight sm:text-5xl">
            {FINALE.pillars.map((p) => (
              <SlideInWords key={p.text} text={p.text} className={cn(accent(p.color).textOnDark)} />
            ))}
          </p>

          <WordReveal
            text={FINALE.tagline}
            offset={['start 0.95', 'end 0.7']}
            className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-muted-cream sm:text-xl"
          />

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <a href="#/gallery" onClick={(e) => go(e, '#/gallery')} className="btn btn-blue">
              <LuImages aria-hidden="true" className="size-4" />
              Explore Photo &amp; Video Gallery
            </a>
            <a href="#/contact" onClick={(e) => go(e, '#/contact')} className="btn btn-red">
              <LuMail aria-hidden="true" className="size-4" />
              Register &amp; Contact Us
              <LuArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a href="#top" onClick={(e) => go(e, '#top')} className="btn btn-dark">
              <LuArrowUp aria-hidden="true" className="size-4" />
              Back to Top
            </a>
          </div>
        </Container>
      </section>
    </SectionContext>
  )
}
