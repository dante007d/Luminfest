import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMapLocationDot, FaYoutube } from 'react-icons/fa6'
import { CLUB } from './site.js'

/*
 * External links ("Where we can be found") and contact form configuration.
 */

export const WHERE_TO_FIND_US = [
  {
    id: 'email',
    label: 'Email Event Desk',
    detail: CLUB.contactEmail,
    note: 'Inquiries, passes & press desk',
    href: `mailto:${CLUB.contactEmail}`,
    icon: FaEnvelope,
    color: 'red',
    external: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: '@luminafest.live',
    note: 'Daily schedule drops, reels & backstage highlights',
    href: 'https://www.instagram.com/',
    icon: FaInstagram,
    color: 'purple',
    external: true,
  },
  {
    id: 'youtube',
    label: 'YouTube',
    detail: 'LuminaFest Official',
    note: 'Keynote recordings, light shows & aftermovies',
    href: 'https://www.youtube.com/',
    icon: FaYoutube,
    color: 'red',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    detail: 'LuminaFest Summit',
    note: 'Speaker announcements & partner network',
    href: 'https://www.linkedin.com/',
    icon: FaLinkedin,
    color: 'blue',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    detail: 'github.com/dante007d/Luminfest',
    note: 'Public schedules, stage controller & web repo',
    href: 'https://github.com/dante007d/Luminfest',
    icon: FaGithub,
    color: 'green',
    external: true,
  },
  {
    id: 'campus',
    label: 'Event Venue Map',
    detail: 'Grand Innovation Campus, Bengaluru',
    note: 'Main Auditorium & Creative Arts Pavilion',
    href: 'https://www.google.com/maps/search/?api=1&query=Bengaluru+Innovation+Campus',
    icon: FaMapLocationDot,
    color: 'gold',
    external: true,
  },
]

export const CONTACT_FORM = {
  recipientEmail: CLUB.contactEmail,
  customEndpoint: '',

  inquiryTypes: [
    'Event Pass Registration',
    'Workshop Seat Reservation',
    '24-Hour Innovation Sprint Team',
    'Gallery / Film Submission',
    'Speaker or Partner Inquiry',
    'General Question',
  ],

  years: ['Student · 1st–2nd Year', 'Student · 3rd–4th Year', 'Postgraduate / Researcher', 'Designer / Engineer / Creator', 'Guest / Media / Mentor'],

  tracks: [
    { id: 'play', label: 'Inspire (Keynotes & Panels)' },
    { id: 'build', label: 'Build (Labs & 24h Sprint)' },
    { id: 'create', label: 'Exhibit (Art, Film & Photos)' },
    { id: 'jam', label: 'Celebrate (Concerts & Night Show)' },
  ],
}
