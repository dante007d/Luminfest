import { FaEnvelope, FaPhone } from 'react-icons/fa6'
import { CLUB } from './site.js'

/*
 * Direct contact channels ("Where we can be found") — strictly Email and Contact Number.
 */
export const WHERE_TO_FIND_US = [
  {
    id: 'email',
    label: 'Gmail',
    detail: CLUB.contactEmail,
    note: 'Direct Gmail inbox for inquiries & registrations',
    href: `mailto:${CLUB.contactEmail}`,
    icon: FaEnvelope,
    color: 'red',
    external: false,
  },
  {
    id: 'phone',
    label: 'Contact Number (India)',
    detail: CLUB.phone,
    note: 'Call directly (+91 93802 94998)',
    href: CLUB.phoneHref,
    icon: FaPhone,
    color: 'blue',
    external: false,
  },
]

export const CONTACT_FORM = {
  recipientEmail: CLUB.contactEmail,
  // Serverless Brevo relay URL (defaults to '/api/brevo-email' on Vercel, or set
  // VITE_BREVO_ENDPOINT when deploying static frontend to GitHub Pages).
  brevoEndpoint: import.meta.env?.VITE_BREVO_ENDPOINT || '/api/brevo-email',
  customEndpoint: '',

  inquiryTypes: [
    'Event Pass Registration',
    'Workshop Seat Reservation',
    '24-Hour Innovation Sprint Team',
    'Gallery / Film Submission',
    'Speaker or Partner Inquiry',
    'General Question',
  ],

  years: [
    'Student · 1st–2nd Year',
    'Student · 3rd–4th Year',
    'Postgraduate / Researcher',
    'Designer / Engineer / Creator',
    'Guest / Media / Mentor',
  ],

  tracks: [
    { id: 'play', label: 'Inspire (Keynotes & Panels)' },
    { id: 'build', label: 'Build (Labs & 24h Sprint)' },
    { id: 'create', label: 'Exhibit (Art, Film & Photos)' },
    { id: 'jam', label: 'Celebrate (Concerts & Night Show)' },
  ],
}
