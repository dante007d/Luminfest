/*
 * Site-wide settings: event brand, logo, navigation pages, and contact metadata.
 */

export const CLUB = {
  name: 'LuminaFest',
  subtitle: 'Innovation, Art & Culture Summit',
  college: 'Grand Innovation Campus · Bengaluru',
  location: 'Main Auditorium & Creative Pavilion, Grand Innovation Campus, Bengaluru 560001',
  meetups: 'November 14–16, 2026 · 9:30 AM – 9:30 PM IST (Three Days Live)',
  // TODO(launch): update with the exact destination email for form submissions.
  contactEmail: 'hello@luminafest.example',
}

export const LOGO = {
  file: 'logo.svg',
  mark: 'logo-mark.svg',
  alt: 'LuminaFest emblem: a radiant geometric starburst prism in cyan, violet, crimson, and amber',
}

export const logoSrc = LOGO.file
export const logoMarkSrc = LOGO.mark

// Top navigation links across pages and key Home sections.
export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#/', page: 'home', section: null },
  { id: 'about', label: 'About', href: '#about', page: 'home', section: 'about' },
  { id: 'events', label: 'Events', href: '#events', page: 'home', section: 'events' },
  { id: 'gallery', label: 'Gallery', href: '#/gallery', page: 'gallery', section: null },
  { id: 'contact', label: 'Contact', href: '#/contact', page: 'contact', section: null },
]

// Chapters shown in the header as you scroll on the Home page.
export const CHAPTERS = [
  { label: 'Welcome', ids: ['top'] },
  { label: 'Highlights', ids: ['pillars'] },
  { label: 'About', ids: ['about'] },
  { label: 'Zones', ids: ['play'] },
  { label: 'Labs', ids: ['build', 'dev-lab'] },
  { label: 'Showcase', ids: ['create', 'art-process', 'art-styles'] },
  { label: 'Guidelines', ids: ['rules'] },
  { label: 'Schedule', ids: ['events'] },
  { label: 'Team', ids: ['guild'] },
  { label: 'Cue Studio', ids: ['forge'] },
  { label: 'Finale', ids: ['finale'] },
]
