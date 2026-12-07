import { LuArrowUpRight, LuMapPin } from 'react-icons/lu'
import { FOOTER } from '../content/copy.js'
import { WHERE_TO_FIND_US } from '../content/links.js'
import { CLUB, NAV_ITEMS, logoMarkSrc } from '../content/site.js'
import { SectionContext } from '../lib/section.js'
import Container from './Container.jsx'
import Wordmark from './Wordmark.jsx'

export default function Footer({ onNavigate }) {
  const handleNav = (event, href) => {
    event.preventDefault()
    if (onNavigate) onNavigate(href)
    else if (typeof window !== 'undefined') window.location.hash = href
  }

  return (
    <SectionContext value={{ id: null, tone: 'dark' }}>
      <footer className="tone-dark border-t border-white/10 bg-[#050810] py-16 text-muted-cream">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1.4fr]">
            <div>
              <a
                href="#/"
                onClick={(e) => handleNav(e, '#/')}
                className="inline-flex items-center gap-3 rounded-lg transition-opacity hover:opacity-90"
              >
                <img
                  src={logoMarkSrc}
                  alt=""
                  width="40"
                  height="40"
                  loading="lazy"
                  className="size-10 rounded-lg border border-white/15"
                />
                <Wordmark className="text-cream" />
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-cream">
                Three days of keynote talks, hands-on innovation labs, visual exhibitions, and open-air concerts at{' '}
                <span className="font-semibold text-cream">{CLUB.college}</span>.
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted-cream">
                <LuMapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-light" />
                <span>{CLUB.location}</span>
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-blue-light">Navigation</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNav(e, item.href)}
                      className="inline-flex items-center gap-2 font-medium text-cream transition-colors hover:text-blue-light"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#forge"
                    onClick={(e) => handleNav(e, '#forge')}
                    className="inline-flex items-center gap-2 font-medium text-cream transition-colors hover:text-gold-light"
                  >
                    Stage Cue Studio
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-blue-light">
                Where We Can Be Found
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {WHERE_TO_FIND_US.map((channel) => {
                  const Icon = channel.icon
                  return (
                    <li key={channel.id}>
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-dark-panel/70 px-3.5 py-2.5 transition-colors hover:border-blue-light/50 hover:bg-dark-panel"
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0 text-blue-light" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-xs font-semibold text-cream">{channel.label}</span>
                          <span className="block truncate text-[0.7rem] text-muted-cream">{channel.detail}</span>
                        </span>
                        {channel.external && (
                          <LuArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-muted-cream transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-light"
                          />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs md:flex-row md:text-left">
            <p>
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {CLUB.name} · {CLUB.subtitle} ·{' '}
              {CLUB.college}
            </p>
            <p>{FOOTER.disclaimer}</p>
          </div>
        </Container>
      </footer>
    </SectionContext>
  )
}
