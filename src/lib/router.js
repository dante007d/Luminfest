import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'

const HOME_SECTIONS = new Set([
  'top',
  'pillars',
  'about',
  'play',
  'build',
  'dev-lab',
  'create',
  'art-process',
  'art-styles',
  'rules',
  'events',
  'guild',
  'forge',
  'finale',
])

const PAGE_TITLES = {
  home: 'LuminaFest 2026 · Innovation, Art & Culture Summit',
  gallery: 'Gallery · LuminaFest 2026',
  contact: 'Contact & Register · LuminaFest 2026',
}

/** Parse a hash or relative href into { page, section, params }. */
export function parseRoute(hashStr = '') {
  const clean = (hashStr || '').replace(/^#/, '')
  const [rawPath, rawQuery = ''] = clean.split('?')
  const params = Object.fromEntries(new URLSearchParams(rawQuery))
  const pathPart = rawPath.replace(/^\/+|\/+$/g, '').toLowerCase()

  if (pathPart === 'gallery') {
    return { page: 'gallery', section: null, params }
  }
  if (pathPart === 'contact') {
    return { page: 'contact', section: null, params }
  }
  if (HOME_SECTIONS.has(pathPart)) {
    return { page: 'home', section: pathPart, params }
  }
  return { page: 'home', section: null, params }
}

export function buildHref(page, params = {}, section = null) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ''),
  ).toString()
  if (page === 'gallery') return `#/gallery${qs ? `?${qs}` : ''}`
  if (page === 'contact') return `#/contact${qs ? `?${qs}` : ''}`
  if (section) return `#${section}`
  return `#/${qs ? `?${qs}` : ''}`
}

function scrollToSectionId(id) {
  if (!id || typeof document === 'undefined') return
  const tryScroll = (attemptsLeft) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (attemptsLeft > 0) {
      requestAnimationFrame(() => tryScroll(attemptsLeft - 1))
    }
  }
  requestAnimationFrame(() => tryScroll(12))
}

function subscribeHash(callback) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

function getClientHash() {
  return typeof window === 'undefined' ? '' : window.location.hash
}

function getServerHash() {
  return ''
}

export function useRouter() {
  const hash = useSyncExternalStore(subscribeHash, getClientHash, getServerHash)
  const route = useMemo(() => parseRoute(hash), [hash])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.title = PAGE_TITLES[route.page] ?? PAGE_TITLES.home
    if (route.section) {
      scrollToSectionId(route.section)
    } else if (hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [hash, route.page, route.section])

  const navigate = useCallback((hrefOrPage, params = {}, section = null) => {
    if (typeof window === 'undefined') return
    const targetHash = hrefOrPage.startsWith('#') ? hrefOrPage : buildHref(hrefOrPage, params, section)
    const next = parseRoute(targetHash)
    if (window.location.hash === targetHash) {
      if (next.section) scrollToSectionId(next.section)
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = targetHash
  }, [])

  return { route, navigate }
}
