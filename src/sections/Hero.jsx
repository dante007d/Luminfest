import { Fragment } from 'react'
import { LuArrowRight, LuCalendar, LuImages, LuMail, LuSparkles } from 'react-icons/lu'
import CountUp from '../components/anim/CountUp.jsx'
import FlipWords from '../components/anim/FlipWords.jsx'
import ScrambleText from '../components/anim/ScrambleText.jsx'
import VelocityMarquee from '../components/anim/VelocityMarquee.jsx'
import Container from '../components/Container.jsx'
import { HERO, MARQUEE, STATS } from '../content/copy.js'
import { cn } from '../lib/cn.js'
import { SectionContext } from '../lib/section.js'

export default function Hero({ onNavigate }) {
  let n = 0
  const letters = (text) =>
    text.split(' ').map((word, w, words) => (
      <Fragment key={`${word}-${w}`}>
        <span className="inline-block whitespace-nowrap">
          {[...word].map((ch) => {
            const i = n++
            return (
              <span key={i} className="pop-letter" style={{ '--d': `${i * 22}ms` }}>
                {ch}
              </span>
            )
          })}
        </span>
        {w < words.length - 1 && ' '}
      </Fragment>
    ))

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <SectionContext value={{ id: 'top', tone: 'dark' }}>
      <section
        id="top"
        aria-labelledby="top-title"
        className="tone-dark bg-dark bg-grid-dark relative isolate overflow-x-clip pb-12 pt-10 text-muted-cream sm:pt-16"
      >
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-light/30 bg-dark-panel/90 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-blue-light">
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-green-light" />
              <ScrambleText text={HERO.eyebrow} trigger="mount" delay={1400} duration={700} />
            </div>

            <h1
              id="top-title"
              className="mt-6 font-sans text-[clamp(2.7rem,6vw,4.85rem)] font-black leading-[1.02] tracking-tight text-cream"
            >
              <span className="sr-only">
                {HERO.headline.join(' ')} {HERO.headlineAccent}
              </span>
              <span aria-hidden="true">
                {HERO.headline.map((line) => (
                  <span key={line} className="block">
                    {letters(line)}
                  </span>
                ))}
                <span className="block bg-gradient-to-r from-blue-light via-purple-light to-ember bg-clip-text text-transparent">
                  {letters(HERO.headlineAccent)}
                </span>
              </span>
            </h1>

            <p className="intro-rise mt-6 max-w-xl text-lg leading-relaxed text-muted-cream [--d:400ms]">
              <span className="sr-only">{HERO.srTagline}</span>
              <span aria-hidden="true">
                {HERO.taglineStart}{' '}
                <FlipWords words={HERO.flipWords} startDelay={1800} className="font-bold text-blue-light" />{' '}
                <span className="font-semibold text-cream">{HERO.taglineAccent}</span>
              </span>
            </p>

            {/* Primary redirecting buttons */}
            <div className="intro-rise mt-8 flex flex-wrap items-center gap-3 [--d:550ms]">
              <a href="#events" onClick={(e) => go(e, '#events')} className="btn btn-red">
                <LuCalendar aria-hidden="true" className="size-4" />
                View Event Schedule
                <LuArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a href="#/gallery" onClick={(e) => go(e, '#/gallery')} className="btn btn-blue">
                <LuImages aria-hidden="true" className="size-4" />
                Live Photo &amp; Video Gallery
              </a>
              <a href="#/contact" onClick={(e) => go(e, '#/contact')} className="btn btn-dark">
                <LuMail aria-hidden="true" className="size-4" />
                Register / Contact
              </a>
            </div>

            {/* Key Festival Metrics */}
            <ul className="intro-rise mt-10 grid grid-cols-2 gap-3 [--d:700ms] sm:grid-cols-4">
              {STATS.map(({ value, label, icon: Icon }) => (
                <li key={label} className="rounded-xl border border-white/10 bg-dark-panel/75 p-3.5">
                  <Icon aria-hidden="true" className="size-5 text-blue-light" />
                  <CountUp value={value} delay={1.6} className="mt-2 block font-sans text-2xl font-black text-cream" />
                  <span className="mt-0.5 block text-xs leading-snug text-muted-cream">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Sleek Bento Media Mosaic */}
          <div className="intro-rise grid gap-4 [--d:300ms]">
            <a
              href="#/gallery"
              onClick={(e) => go(e, '#/gallery')}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-dark-panel shadow-2xl"
            >
              <video
                src="gallery/stage-lights.mp4"
                poster="gallery/mainstage-concert.webp"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
                <div>
                  <p className="font-mono text-[0.7rem] font-bold uppercase tracking-widest text-blue-light">
                    ● Live Stage Loop
                  </p>
                  <p className="text-sm font-bold text-cream">Mainstage Light &amp; Sound Showcase</p>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-cream backdrop-blur-sm">
                  Open Gallery →
                </span>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-4">
              <a
                href="#events"
                onClick={(e) => go(e, '#events')}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-dark-panel"
              >
                <img
                  src="gallery/keynote-auditorium.webp"
                  alt="Keynote auditorium stage"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-3">
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-purple-light">
                    6 Flagship Events
                  </p>
                  <p className="text-sm font-bold text-cream">Nov 14–16 Schedule</p>
                </div>
              </a>

              <a
                href="#forge"
                onClick={(e) => go(e, '#forge')}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-dark-panel"
              >
                <img
                  src="gallery/sunset-amphitheater.webp"
                  alt="Sunset open-air amphitheater"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-3">
                  <p className="font-mono text-[0.68rem] font-bold uppercase tracking-wider text-gold-light">
                    Interactive Feature
                  </p>
                  <p className="text-sm font-bold text-cream">Mint Your Stage Pass →</p>
                </div>
              </a>
            </div>
          </div>
        </Container>

        {/* Bottom sleek ticker ribbon */}
        <div className="mt-16 border-y border-white/10 bg-dark-panel/70 py-3.5">
          <VelocityMarquee speed={2.2}>
            {MARQUEE.pillars.concat(MARQUEE.tools).map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-6 pr-6 font-mono text-sm font-bold uppercase tracking-widest text-muted-cream">
                {item}
                <LuSparkles aria-hidden="true" className={cn('size-4', idx % 2 === 0 ? 'text-blue-light' : 'text-ember')} />
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </section>
    </SectionContext>
  )
}
