import { useEffect, useState } from 'react'
import { LuArrowRight, LuMenu, LuX } from 'react-icons/lu'
import { CHAPTERS, LOGO, NAV_ITEMS, logoMarkSrc } from '../content/site.js'
import { cn } from '../lib/cn.js'
import { SectionContext } from '../lib/section.js'
import ScrollProgress from './anim/ScrollProgress.jsx'
import Container from './Container.jsx'
import Wordmark from './Wordmark.jsx'

function useChapter(active) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!active || !('IntersectionObserver' in window)) return undefined
    const chapterOf = new Map()
    CHAPTERS.forEach((chapter, i) => chapter.ids.forEach((id) => chapterOf.set(id, i)))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && chapterOf.has(entry.target.id)) setIndex(chapterOf.get(entry.target.id))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [active])
  return index
}

/**
 * Sleek translucent frosted-glass navigation bar with centered pill links,
 * register CTA, and scroll progress indicator.
 */
export default function Header({ route, onNavigate }) {
  const page = route?.page ?? 'home'
  const index = useChapter(page === 'home')
  const [menuOpen, setMenuOpen] = useState(false)
  const chapter = CHAPTERS[index] ?? CHAPTERS[0]
  const pad = (n) => String(n).padStart(2, '0')

  const handleLinkClick = (event, item) => {
    event.preventDefault()
    setMenuOpen(false)
    if (onNavigate) onNavigate(item.href)
    else if (typeof window !== 'undefined') window.location.hash = item.href
  }

  return (
    <SectionContext value={{ id: null, tone: 'dark' }}>
      <header className="tone-dark sticky top-0 z-50 border-b border-white/10 bg-[#070B12]/85 text-cream backdrop-blur-md">
        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, { href: '#/' })}
            aria-label="LuminaFest Home"
            className="flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-90"
          >
            <img src={logoMarkSrc} alt={LOGO.alt} width="36" height="36" className="size-9 rounded-lg border border-white/15" />
            <Wordmark className="text-cream" />
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-dark-panel/80 p-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.id === 'home' && page === 'home' && !route?.section) ||
                (item.section && page === 'home' && route?.section === item.section) ||
                (item.page !== 'home' && page === item.page)
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-sm font-semibold transition-all',
                    isActive
                      ? 'bg-blue-light text-ink shadow-sm'
                      : 'text-muted-cream hover:bg-white/10 hover:text-cream',
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            {page === 'home' && (
              <span aria-hidden="true" className="hidden font-mono text-xs text-muted-cream xl:inline">
                {pad(index + 1)}/{pad(CHAPTERS.length)} · <span className="text-blue-light">{chapter.label}</span>
              </span>
            )}
            <a
              href="#/contact"
              onClick={(e) => handleLinkClick(e, { href: '#/contact' })}
              className="hidden items-center gap-1.5 rounded-full bg-red-bright px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Get Pass
              <LuArrowRight aria-hidden="true" className="size-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 bg-dark-panel text-cream md:hidden"
            >
              {menuOpen ? <LuX className="size-5" /> : <LuMenu className="size-5" />}
            </button>
          </div>
        </Container>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="border-t border-white/10 bg-dark px-5 pb-5 pt-3 md:hidden"
          >
            <ul className="grid gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  (item.id === 'home' && page === 'home' && !route?.section) ||
                  (item.section && page === 'home' && route?.section === item.section) ||
                  (item.page !== 'home' && page === item.page)
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold',
                        isActive ? 'bg-blue-light text-ink' : 'bg-dark-panel text-cream hover:bg-white/10',
                      )}
                    >
                      {item.label}
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}

        <ScrollProgress className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-blue-light via-purple-light to-ember" />
      </header>
    </SectionContext>
  )
}
