import { useMemo, useState } from 'react'
import {
  LuArrowLeft,
  LuCheck,
  LuCircleAlert,
  LuCopy,
  LuExternalLink,
  LuLoaderCircle,
  LuMail,
  LuPhone,
  LuSend,
  LuSparkles,
  LuUsers,
} from 'react-icons/lu'
import Container from '../components/Container.jsx'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { EVENTS } from '../content/events.js'
import { CONTACT_FORM, WHERE_TO_FIND_US } from '../content/links.js'
import { CLUB } from '../content/site.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'
import { SectionContext } from '../lib/section.js'

const inputCls =
  'mt-1.5 block w-full rounded-lg border-2 border-cream-panel bg-cream/60 px-3.5 py-2.5 text-ink placeholder:text-muted/75 transition-colors hover:border-muted focus:border-blue focus:bg-paper-light focus:outline-none'

function buildMailBody(form) {
  return [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone / WhatsApp: ${form.phone || 'Not provided'}`,
    `Organization / College: ${form.department || 'Not provided'}`,
    `Role / Year: ${form.year}`,
    `Inquiry Type: ${form.inquiryType}`,
    `Event: ${form.event || 'General'}`,
    `Tracks: ${form.tracks.length ? form.tracks.join(', ') : 'None selected'}`,
    `Stage Pass / Handle: ${form.handle || 'Not provided'}`,
    '',
    'Message:',
    form.message,
  ].join('\n')
}

function buildGmailComposeUrl({ to, subject, body }) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: to || '',
    su: subject || '',
    body: body || '',
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}

const OUTREACH_TEMPLATES = [
  {
    label: 'Event Invite',
    subject: 'Invitation · LuminaFest 2026 (Nov 14–16)',
    body: `Hi there,\n\nYou're invited to LuminaFest 2026 (Nov 14–16) featuring keynotes, hands-on innovation labs, visual exhibitions, and evening concerts.\n\nReply to confirm your pass or call us at ${CLUB.phone}.\n\nBest regards,\n${CLUB.contactEmail}`,
  },
  {
    label: 'Pass Confirmed',
    subject: 'Your LuminaFest 2026 Pass Is Confirmed!',
    body: `Hello!\n\nYour registration for LuminaFest 2026 is confirmed. Doors open at 9:30 AM IST on Nov 14.\n\nNeed help at the venue? Reach us at ${CLUB.contactEmail} or ${CLUB.phone}.\n\nSee you there!`,
  },
]

export default function ContactPage({ routeParams = {}, onNavigate }) {
  const preselectedEvent = routeParams.event || ''
  const preselectedTrack = routeParams.track ? [routeParams.track] : []
  const prefilledPass = routeParams.pass || ''

  const [mode, setMode] = useState('inbound') // 'inbound' (receive form mails) | 'outbound' (send emails to people)

  // Mode 1: Contact / Registration Form (dispatches to your Gmail + auto-replies to attendee)
  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    department: '',
    year: CONTACT_FORM.years[0],
    inquiryType: preselectedEvent ? 'Event Pass Registration' : CONTACT_FORM.inquiryTypes[0],
    event: preselectedEvent || 'Full 3-Day Festival Pass',
    tracks: preselectedTrack,
    handle: prefilledPass,
    message: prefilledPass
      ? `Hello LuminaFest Team! Here is my custom Stage Pass (${prefilledPass}). Please register me for updates!`
      : '',
  }))

  const [recipientEmail, setRecipientEmail] = useState(CONTACT_FORM.recipientEmail)
  const [status, setStatus] = useState('idle') // idle | sending | sent | fallback
  const [providerUsed, setProviderUsed] = useState('brevo')
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedId, setCopiedId] = useState('')

  // Mode 2: Direct Email to People Composer
  const [toPeople, setToPeople] = useState('')
  const [outSubject, setOutSubject] = useState('LuminaFest 2026 · Event Update')
  const [outBody, setOutBody] = useState(OUTREACH_TEMPLATES[0].body)
  const [outStatus, setOutStatus] = useState('idle') // idle | sending | sent | fallback
  const [outError, setOutError] = useState('')

  const mailSubject = useMemo(
    () =>
      `[LuminaFest 2026] ${form.inquiryType}${form.event && form.event !== 'Full 3-Day Festival Pass' ? ` — ${form.event}` : ''} (${form.name || 'Visitor'})`,
    [form.inquiryType, form.event, form.name],
  )

  const mailBodyText = useMemo(() => buildMailBody(form), [form])

  const mailtoHref = useMemo(
    () =>
      `mailto:${recipientEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBodyText)}`,
    [recipientEmail, mailSubject, mailBodyText],
  )

  const gmailComposeHref = useMemo(
    () => buildGmailComposeUrl({ to: recipientEmail, subject: mailSubject, body: mailBodyText }),
    [recipientEmail, mailSubject, mailBodyText],
  )

  const outboundMailtoHref = useMemo(
    () =>
      `mailto:${toPeople.trim()}?subject=${encodeURIComponent(outSubject)}&body=${encodeURIComponent(outBody)}`,
    [toPeople, outSubject, outBody],
  )

  const outboundGmailHref = useMemo(
    () => buildGmailComposeUrl({ to: toPeople.trim(), subject: outSubject, body: outBody }),
    [toPeople, outSubject, outBody],
  )

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errorMsg) setErrorMsg('')
  }

  const toggleTrack = (trackId) => {
    setForm((prev) => ({
      ...prev,
      tracks: prev.tracks.includes(trackId)
        ? prev.tracks.filter((t) => t !== trackId)
        : [...prev.tracks, trackId],
    }))
  }

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      setTimeout(() => setCopiedId(''), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message before submitting.')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    const targetInbox = recipientEmail.trim() || CONTACT_FORM.recipientEmail
    const brevoPayload = {
      mode: 'inbound',
      notifyInbox: targetInbox,
      name: form.name,
      email: form.email,
      phone: form.phone || 'Not provided',
      department: form.department || 'Not provided',
      year: form.year,
      inquiryType: form.inquiryType,
      event: form.event,
      tracks: form.tracks.length ? form.tracks.join(', ') : 'None selected',
      handle: form.handle || 'Not provided',
      message: form.message,
    }

    // 1. Try Brevo serverless automation first (sends confirmation email FROM you TO the visitor + notifies you)
    if (CONTACT_FORM.brevoEndpoint) {
      try {
        const brevoRes = await fetch(CONTACT_FORM.brevoEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(brevoPayload),
        })
        const brevoData = await brevoRes.json().catch(() => ({}))
        if (brevoRes.ok && brevoData.ok) {
          setProviderUsed('Brevo')
          setStatus('sent')
          return
        }
      } catch {
        // Fall through to FormSubmit when serverless endpoint isn't deployed on static preview
      }
    }

    // 2. Fallback: FormSubmit AJAX
    const endpoint = CONTACT_FORM.customEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(targetInbox)}`
    const payload = {
      _subject: mailSubject,
      _replyto: form.email,
      _template: 'table',
      _captcha: 'false',
      _autoresponse: `Hi ${form.name}, thank you for contacting LuminaFest 2026! We received your details for "${form.event}" and will reply from ${targetInbox} or ${CLUB.phone} soon.`,
      name: form.name,
      email: form.email,
      phone: form.phone || 'Not provided',
      organization: form.department || 'Not provided',
      role: form.year,
      inquiryType: form.inquiryType,
      event: form.event,
      tracks: form.tracks.length ? form.tracks.join(', ') : 'None selected',
      stagePass: form.handle || 'Not provided',
      message: form.message,
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || `Server responded ${response.status}`)
      }
      setProviderUsed('FormSubmit')
      setStatus('sent')
    } catch (err) {
      setErrorMsg(
        err?.message && !String(err.message).includes('Failed to fetch')
          ? `Mail relay notice: ${err.message}. Click "Send via Gmail" below to send immediately.`
          : 'Could not reach the external mail relay from this environment. Click "Send via Gmail" or your mail app below to deliver right away.',
      )
      setStatus('fallback')
    }
  }

  const handleOutboundSend = async (event) => {
    event.preventDefault()
    const recipients = toPeople
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    if (recipients.length === 0 || !outSubject.trim() || !outBody.trim()) {
      setOutError('Enter at least one recipient email address, subject, and message.')
      return
    }

    setOutError('')
    setOutStatus('sending')

    // 1. Try Brevo serverless endpoint first to email all listed recipients directly
    if (CONTACT_FORM.brevoEndpoint) {
      try {
        const brevoRes = await fetch(CONTACT_FORM.brevoEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            mode: 'outbound',
            recipients,
            subject: outSubject,
            message: outBody,
          }),
        })
        const brevoData = await brevoRes.json().catch(() => ({}))
        if (brevoRes.ok && brevoData.ok) {
          setProviderUsed('Brevo')
          setOutStatus('sent')
          return
        }
      } catch {
        // Fall through to FormSubmit / Gmail Compose
      }
    }

    // 2. Single-recipient FormSubmit fallback or instant Gmail Compose
    if (recipients.length === 1) {
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipients[0])}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: outSubject,
            _replyto: CLUB.contactEmail,
            _captcha: 'false',
            from: `${CLUB.name} (${CLUB.contactEmail})`,
            contact: CLUB.phone,
            message: outBody,
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Recipient inbox is not yet activated on FormSubmit')
        }
        setProviderUsed('FormSubmit')
        setOutStatus('sent')
        return
      } catch (err) {
        setOutError(
          `${err?.message || 'Brevo API not yet configured on server'} — click "Open & Send in Gmail" below to send straight from ${CLUB.contactEmail} to ${recipients.join(', ')}!`,
        )
        setOutStatus('fallback')
        return
      }
    }

    setOutError(
      `Ready to email ${recipients.length} recipients (${recipients.join(', ')}). Click "Open & Send in Gmail" below, or configure BREVO_API_KEY on Vercel (see BREVO_SETUP.md) to send via Brevo!`,
    )
    setOutStatus('fallback')
  }

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <>
      <SectionContext value={{ id: 'contact-hero', tone: 'dark' }}>
        <section className="tone-dark bg-dark bg-grid-dark relative isolate overflow-x-clip border-b border-white/10 pb-12 pt-10 text-muted-cream sm:pt-14">
          <Container>
            <a
              href="#/"
              onClick={(e) => go(e, '#/')}
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-blue-light transition-transform hover:-translate-x-1"
            >
              <LuArrowLeft aria-hidden="true" className="size-4" />
              Back to Home
            </a>

            <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.35fr_0.85fr]">
              <SectionHeading
                kicker="Email & Direct Contact"
                title="Contact & Send Emails"
                intro={`Reach us directly at ${CLUB.contactEmail} or ${CLUB.phone}, register for an event, or compose and send emails directly to attendees.`}
              />

              {(preselectedEvent || prefilledPass) && (
                <div className="rounded-2xl border border-blue-light/35 bg-dark-panel/90 p-5 text-sm shadow-lg">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-light">
                    Pre-filled from your selection
                  </p>
                  {preselectedEvent && <p className="mt-1.5 font-semibold text-cream">Event: {preselectedEvent}</p>}
                  {prefilledPass && <p className="mt-1 font-mono text-xs text-gold-light">Pass: {prefilledPass}</p>}
                </div>
              )}
            </div>
          </Container>
        </section>
      </SectionContext>

      <SectionContext value={{ id: 'contact-main', tone: 'dark' }}>
        <section aria-label="Contact form and channels" className="tone-dark bg-dark relative py-14 text-muted-cream sm:py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.3fr_0.85fr] lg:items-start">
            {/* LEFT: Dual-Mode Mail Card */}
            <Reveal>
              <PaperCard surface="paper" innerClassName="p-6 sm:p-9">
                {/* Mode switcher */}
                <div role="tablist" aria-label="Email mode" className="mb-6 flex flex-wrap gap-2 rounded-xl bg-cream p-1.5">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'inbound'}
                    onClick={() => setMode('inbound')}
                    className={cn(
                      'inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all',
                      mode === 'inbound' ? 'bg-dark text-cream shadow-sm' : 'text-ink hover:bg-white/70',
                    )}
                  >
                    <LuMail aria-hidden="true" className="size-4" />
                    Contact / Register Form
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'outbound'}
                    onClick={() => setMode('outbound')}
                    className={cn(
                      'inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-all',
                      mode === 'outbound' ? 'bg-blue text-cream shadow-sm' : 'text-ink hover:bg-white/70',
                    )}
                  >
                    <LuUsers aria-hidden="true" className="size-4" />
                    Send Email to People
                  </button>
                </div>

                {mode === 'inbound' ? (
                  status === 'sent' ? (
                    <div role="status" className="py-6 text-center">
                      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-green text-cream shadow-md">
                        <LuSparkles aria-hidden="true" className="size-8" />
                      </div>
                      <h2 className="mt-5 font-sans text-3xl font-black text-ink">Message Sent via {providerUsed}!</h2>
                      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">
                        Your details were delivered to <span className="font-semibold text-ink">{recipientEmail}</span>, and an
                        automated confirmation email was sent from <span className="font-semibold text-ink">{CLUB.contactEmail}</span>{' '}
                        to <span className="font-semibold text-ink">{form.email}</span>.
                      </p>

                      <div className="mx-auto mt-6 max-w-lg rounded-xl border border-ink/10 bg-cream p-4 text-left text-xs text-ink">
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue">Submission Summary</p>
                        <pre className="mt-2 whitespace-pre-wrap font-mono text-[0.75rem] leading-relaxed text-ink">
                          {mailBodyText}
                        </pre>
                      </div>

                      <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <a href={gmailComposeHref} target="_blank" rel="noopener noreferrer" className="btn btn-blue btn-sm">
                          <LuExternalLink aria-hidden="true" className="size-4" />
                          Open in Gmail
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setStatus('idle')
                            setForm((prev) => ({ ...prev, message: '' }))
                          }}
                          className="btn btn-red btn-sm"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                        <div>
                          <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue">
                            Direct Gmail Dispatch
                          </p>
                          <h2 className="font-sans text-2xl font-black text-ink">Send Us Your Details</h2>
                        </div>
                        <label className="flex items-center gap-1.5 rounded-full border border-cream-panel bg-cream px-3 py-1 font-mono text-xs text-ink">
                          <span className="font-bold text-red-bright">To:</span>
                          <input
                            type="email"
                            aria-label="Receiver email address"
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                            className="w-44 bg-transparent text-xs text-ink focus:outline-none"
                          />
                        </label>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="cf-name" className="block text-sm font-bold text-ink">
                            Full Name <span className="text-red-bright">*</span>
                          </label>
                          <input
                            id="cf-name"
                            name="name"
                            type="text"
                            required
                            placeholder="e.g. Aarav Kulkarni"
                            value={form.name}
                            onChange={(e) => updateField('name', e.target.value)}
                            className={inputCls}
                          />
                        </div>

                        <div>
                          <label htmlFor="cf-email" className="block text-sm font-bold text-ink">
                            Your Email Address <span className="text-red-bright">*</span>
                          </label>
                          <input
                            id="cf-email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@gmail.com"
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="cf-phone" className="block text-sm font-bold text-ink">
                            Indian Contact Number
                          </label>
                          <input
                            id="cf-phone"
                            name="phone"
                            type="tel"
                            placeholder="+91 93802 94998"
                            value={form.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            className={inputCls}
                          />
                        </div>

                        <div>
                          <label htmlFor="cf-dept" className="block text-sm font-bold text-ink">
                            Organization / College
                          </label>
                          <input
                            id="cf-dept"
                            name="department"
                            type="text"
                            placeholder="e.g. Design Studio / Campus"
                            value={form.department}
                            onChange={(e) => updateField('department', e.target.value)}
                            className={inputCls}
                          />
                        </div>

                        <div>
                          <label htmlFor="cf-year" className="block text-sm font-bold text-ink">
                            Role / Year
                          </label>
                          <select
                            id="cf-year"
                            name="year"
                            value={form.year}
                            onChange={(e) => updateField('year', e.target.value)}
                            className={inputCls}
                          >
                            {CONTACT_FORM.years.map((y) => (
                              <option key={y} value={y}>
                                {y}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="cf-inquiry" className="block text-sm font-bold text-ink">
                            Inquiry Type <span className="text-red-bright">*</span>
                          </label>
                          <select
                            id="cf-inquiry"
                            name="inquiryType"
                            value={form.inquiryType}
                            onChange={(e) => updateField('inquiryType', e.target.value)}
                            className={inputCls}
                          >
                            {CONTACT_FORM.inquiryTypes.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="cf-event" className="block text-sm font-bold text-ink">
                            Selected Session / Event
                          </label>
                          <select
                            id="cf-event"
                            name="event"
                            value={form.event}
                            onChange={(e) => updateField('event', e.target.value)}
                            className={inputCls}
                          >
                            <option value="Full 3-Day Festival Pass">Full 3-Day Festival Pass</option>
                            {EVENTS.map((ev) => (
                              <option key={ev.slug} value={ev.title}>
                                {ev.title} ({ev.week_or_date})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <fieldset>
                        <legend className="text-sm font-bold text-ink">Tracks Interested In</legend>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {CONTACT_FORM.tracks.map((tr) => {
                            const checked = form.tracks.includes(tr.id)
                            return (
                              <label
                                key={tr.id}
                                className={cn(
                                  'flex cursor-pointer items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-semibold transition-colors',
                                  checked
                                    ? 'border-blue bg-blue text-cream'
                                    : 'border-cream-panel bg-cream text-ink hover:border-blue',
                                )}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleTrack(tr.id)}
                                  className="sr-only"
                                />
                                {tr.label}
                              </label>
                            )
                          })}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="cf-handle" className="block text-sm font-bold text-ink">
                          Custom Stage Pass ID (Optional)
                        </label>
                        <input
                          id="cf-handle"
                          name="handle"
                          type="text"
                          placeholder="e.g. LUM-ALEX-0240"
                          value={form.handle}
                          onChange={(e) => updateField('handle', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      <div>
                        <label htmlFor="cf-msg" className="block text-sm font-bold text-ink">
                          Your Message &amp; Details <span className="text-red-bright">*</span>
                        </label>
                        <textarea
                          id="cf-msg"
                          name="message"
                          rows={4}
                          required
                          placeholder="Share your project idea, workshop interest, or question..."
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          className={inputCls}
                        />
                      </div>

                      {errorMsg && (
                        <div role="alert" className="flex items-start gap-2.5 rounded-xl border-2 border-red-bright bg-note-pink p-4 text-sm text-ink">
                          <LuCircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-bright" />
                          <div className="space-y-2.5">
                            <p className="font-medium">{errorMsg}</p>
                            {status === 'fallback' && (
                              <div className="flex flex-wrap gap-2">
                                <a href={gmailComposeHref} target="_blank" rel="noopener noreferrer" className="btn btn-blue btn-sm">
                                  <LuExternalLink aria-hidden="true" className="size-4" />
                                  Send via Gmail
                                </a>
                                <a href={mailtoHref} className="btn btn-red btn-sm">
                                  <LuMail aria-hidden="true" className="size-4" />
                                  Mail App
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(mailBodyText, 'copy-inbound')}
                                  className="btn btn-dark btn-sm"
                                >
                                  {copiedId === 'copy-inbound' ? <LuCheck aria-hidden="true" className="size-4" /> : <LuCopy aria-hidden="true" className="size-4" />}
                                  {copiedId === 'copy-inbound' ? 'Copied' : 'Copy'}
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="btn btn-red disabled:cursor-wait disabled:opacity-75"
                        >
                          {status === 'sending' ? (
                            <>
                              <LuLoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                              Sending Mail…
                            </>
                          ) : (
                            <>
                              <LuSend aria-hidden="true" className="size-4" />
                              Submit &amp; Send Mail
                            </>
                          )}
                        </button>

                        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                          <a
                            href={gmailComposeHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-blue underline underline-offset-4 hover:text-ink"
                          >
                            <LuExternalLink aria-hidden="true" className="size-3.5" />
                            Send via Gmail Web
                          </a>
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1 text-muted underline underline-offset-4 hover:text-ink"
                          >
                            <LuMail aria-hidden="true" className="size-3.5" />
                            Default Mail App
                          </a>
                        </div>
                      </div>
                    </form>
                  )
                ) : (
                  /* MODE 2: Send Emails to People Composer */
                  <form onSubmit={handleOutboundSend} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue">
                          Outreach Mailer
                        </p>
                        <h2 className="font-sans text-2xl font-black text-ink">Send Email to People</h2>
                      </div>
                      <span className="rounded-full bg-cream px-3 py-1 font-mono text-xs text-ink">
                        From: {CLUB.contactEmail}
                      </span>
                    </div>

                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted">Quick Templates</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {OUTREACH_TEMPLATES.map((tpl) => (
                          <button
                            key={tpl.label}
                            type="button"
                            onClick={() => {
                              setOutSubject(tpl.subject)
                              setOutBody(tpl.body)
                            }}
                            className="rounded-full border border-ink/15 bg-cream px-3 py-1 text-xs font-semibold text-ink hover:border-blue hover:text-blue"
                          >
                            {tpl.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="out-to" className="block text-sm font-bold text-ink">
                        Recipient Email(s) <span className="text-red-bright">*</span>
                      </label>
                      <input
                        id="out-to"
                        type="text"
                        required
                        placeholder="e.g. guest1@gmail.com, guest2@gmail.com"
                        value={toPeople}
                        onChange={(e) => {
                          setToPeople(e.target.value)
                          setOutError('')
                          setOutStatus('idle')
                        }}
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="out-su" className="block text-sm font-bold text-ink">
                        Subject <span className="text-red-bright">*</span>
                      </label>
                      <input
                        id="out-su"
                        type="text"
                        required
                        value={outSubject}
                        onChange={(e) => setOutSubject(e.target.value)}
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label htmlFor="out-body" className="block text-sm font-bold text-ink">
                        Email Message <span className="text-red-bright">*</span>
                      </label>
                      <textarea
                        id="out-body"
                        rows={6}
                        required
                        value={outBody}
                        onChange={(e) => setOutBody(e.target.value)}
                        className={inputCls}
                      />
                    </div>

                    {outStatus === 'sent' && (
                      <div role="status" className="rounded-xl border-2 border-green bg-note-green p-4 text-sm font-semibold text-ink">
                        Email dispatched to {toPeople} via {providerUsed}!
                      </div>
                    )}

                    {outError && (
                      <div role="alert" className="flex items-start gap-2.5 rounded-xl border-2 border-blue bg-note-blue p-4 text-sm text-ink">
                        <LuCircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-blue" />
                        <p className="font-medium">{outError}</p>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={outboundGmailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-blue"
                      >
                        <LuExternalLink aria-hidden="true" className="size-4" />
                        Open &amp; Send in Gmail
                      </a>
                      <a href={outboundMailtoHref} className="btn btn-dark">
                        <LuMail aria-hidden="true" className="size-4" />
                        Open Mail App
                      </a>
                      <button
                        type="submit"
                        disabled={outStatus === 'sending'}
                        className="btn btn-red"
                      >
                        <LuSend aria-hidden="true" className="size-4" />
                        {outStatus === 'sending' ? 'Sending…' : 'Send via Web Relay'}
                      </button>
                    </div>
                  </form>
                )}
              </PaperCard>
            </Reveal>

            {/* RIGHT: Only Email and Indian Contact Number */}
            <div className="space-y-6">
              <Reveal delay={100}>
                <p className="kicker text-blue-light">Direct Contact</p>
                <h2 className="mt-1 font-sans text-3xl font-black text-cream">Email &amp; Phone</h2>
                <p className="mt-2 text-base text-muted-cream">
                  Reach us directly via Gmail or Indian mobile contact — no third-party redirects needed.
                </p>

                <ul className="mt-6 grid gap-4">
                  {WHERE_TO_FIND_US.map((channel) => {
                    const Icon = channel.id === 'email' ? LuMail : LuPhone
                    const c = accent(channel.color)
                    return (
                      <li key={channel.id} className="rounded-2xl border border-white/10 bg-dark-panel p-5">
                        <div className="flex items-start gap-4">
                          <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-xl text-xl', c.bg, c.on)}>
                            <Icon aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted-cream">
                              {channel.label}
                            </p>
                            <a
                              href={channel.href}
                              className="mt-1 block truncate font-sans text-lg font-bold text-cream hover:text-blue-light"
                            >
                              {channel.detail}
                            </a>
                            <p className="mt-0.5 text-xs text-muted-cream">{channel.note}</p>

                            <div className="mt-3 flex flex-wrap gap-2">
                              <a href={channel.href} className="btn btn-blue btn-sm">
                                {channel.id === 'email' ? 'Email Now' : 'Call Now'}
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(channel.detail, channel.id)}
                                className="btn btn-dark btn-sm"
                              >
                                {copiedId === channel.id ? <LuCheck aria-hidden="true" className="size-4 text-green-light" /> : <LuCopy aria-hidden="true" className="size-4" />}
                                {copiedId === channel.id ? 'Copied!' : 'Copy'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>
      </SectionContext>
    </>
  )
}
