import { useMemo, useState } from 'react'
import {
  LuArrowLeft,
  LuArrowUpRight,
  LuCheck,
  LuCircleAlert,
  LuClock,
  LuCopy,
  LuLoaderCircle,
  LuMail,
  LuMapPin,
  LuSend,
  LuSparkles,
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
  'mt-1.5 block w-full rounded-lg border-2 border-cream-panel bg-cream/60 px-3.5 py-2.5 text-ink placeholder:text-muted/75 transition-colors hover:border-muted focus:border-red-bright focus:bg-paper-light focus:outline-none'

function buildMailBody(form) {
  return [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone / WhatsApp: ${form.phone || 'Not provided'}`,
    `Department / College: ${form.department || 'Not provided'}`,
    `Year / Role: ${form.year}`,
    `Inquiry Type: ${form.inquiryType}`,
    `Event of Interest: ${form.event || 'General'}`,
    `Tracks: ${form.tracks.length ? form.tracks.join(', ') : 'None selected'}`,
    `Gamertag / Handle / Guild Pass: ${form.handle || 'Not provided'}`,
    '',
    'Message:',
    form.message,
  ].join('\n')
}

export default function ContactPage({ routeParams = {}, onNavigate }) {
  const preselectedEvent = routeParams.event || ''
  const preselectedTrack = routeParams.track ? [routeParams.track] : []
  const prefilledPass = routeParams.pass || ''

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
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMailBody, setCopiedMailBody] = useState(false)

  const mailSubject = useMemo(
    () =>
      `[LuminaFest 2026] ${form.inquiryType}${form.event && form.event !== 'Full 3-Day Festival Pass' ? ` — ${form.event}` : ''} (${form.name || 'Visitor'})`,
    [form.inquiryType, form.event, form.name],
  )

  const mailtoHref = useMemo(() => {
    const body = buildMailBody(form)
    return `mailto:${recipientEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`
  }, [form, mailSubject, recipientEmail])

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

  const handleCopy = async (text, setter) => {
    try {
      await navigator.clipboard.writeText(text)
      setter(true)
      setTimeout(() => setter(false), 2000)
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

    const endpoint =
      CONTACT_FORM.customEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail.trim() || CONTACT_FORM.recipientEmail)}`

    const payload = {
      _subject: mailSubject,
      _replyto: form.email,
      _template: 'table',
      _captcha: 'false',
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
      setStatus('sent')
    } catch (err) {
      setErrorMsg(
        err?.message && !String(err.message).includes('Failed to fetch')
          ? `Direct web mail service note: ${err.message}. You can send right away via your mail app below.`
          : 'Could not reach the external mail relay from this session. Use the pre-filled email dispatch button below to send directly from your mail app.',
      )
      setStatus('fallback')
    }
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
                kicker="Register · Collaborate · Ask"
                title="Contact LuminaFest"
                intro={`Fill in your details below to register for passes, reserve a workshop seat, or reach our organizing team. Submitting sends your details straight to ${CONTACT_FORM.recipientEmail}.`}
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
          <Container className="grid gap-12 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
            {/* LEFT: Clean Modern Form Card */}
            <Reveal>
              <PaperCard surface="paper" innerClassName="p-6 sm:p-9">
                {status === 'sent' ? (
                  <div role="status" className="py-6 text-center">
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-green text-cream shadow-md">
                      <LuSparkles aria-hidden="true" className="size-8" />
                    </div>
                    <h2 className="mt-5 font-marker text-4xl text-ink">Message Dispatched!</h2>
                    <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">
                      Your details have been submitted to <span className="font-semibold text-ink">{recipientEmail}</span>.
                      Our event team will reply shortly with your confirmation.
                    </p>

                    <div className="mx-auto mt-6 max-w-lg rounded-xl border-2 border-ink/10 bg-cream p-4 text-left text-xs text-ink">
                      <p className="font-ui text-xs font-bold uppercase tracking-wider text-red-bright">Submission Summary</p>
                      <pre className="mt-2 whitespace-pre-wrap font-mono text-[0.75rem] leading-relaxed text-ink">
                        {buildMailBody(form)}
                      </pre>
                    </div>

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <a href={mailtoHref} className="btn btn-dark btn-sm">
                        <LuMail aria-hidden="true" className="size-4" />
                        Also Open in Mail App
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
                        <p className="font-ui text-xs font-bold uppercase tracking-widest text-red-bright">
                          Direct Event Dispatch
                        </p>
                        <h2 className="font-marker text-3xl text-ink">Send Us Your Details</h2>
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
                          Email Address <span className="text-red-bright">*</span>
                        </label>
                        <input
                          id="cf-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label htmlFor="cf-phone" className="block text-sm font-bold text-ink">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="cf-phone"
                          name="phone"
                          type="tel"
                          placeholder="+91 98xxx xxxxx"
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
                          Year / Role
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
                                  ? 'border-red-bright bg-red-bright text-cream'
                                  : 'border-cream-panel bg-cream text-ink hover:border-red-bright',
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
                        Social Handle / Custom Stage Pass ID
                      </label>
                      <input
                        id="cf-handle"
                        name="handle"
                        type="text"
                        placeholder="e.g. @alex_creates or LUM-2026-..."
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
                        placeholder="Share your project idea, workshop interest, exhibition link, or question..."
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        className={inputCls}
                      />
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border-2 border-red-bright bg-note-pink p-3.5 text-sm text-ink"
                      >
                        <LuCircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-bright" />
                        <div className="space-y-2">
                          <p className="font-medium">{errorMsg}</p>
                          {status === 'fallback' && (
                            <div className="flex flex-wrap gap-2">
                              <a href={mailtoHref} className="btn btn-red btn-sm">
                                <LuMail aria-hidden="true" className="size-4" />
                                Open Pre-Filled Email ({recipientEmail})
                              </a>
                              <button
                                type="button"
                                onClick={() => handleCopy(buildMailBody(form), setCopiedMailBody)}
                                className="btn btn-dark btn-sm"
                              >
                                {copiedMailBody ? <LuCheck aria-hidden="true" className="size-4" /> : <LuCopy aria-hidden="true" className="size-4" />}
                                {copiedMailBody ? 'Copied Message' : 'Copy Details'}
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

                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted underline decoration-red-bright/50 underline-offset-4 hover:text-red-bright"
                      >
                        <LuMail aria-hidden="true" className="size-3.5" />
                        Or send via local mail client
                      </a>
                    </div>
                  </form>
                )}
              </PaperCard>
            </Reveal>

            {/* RIGHT: Where We Can Be Found */}
            <div className="space-y-7">
              <Reveal delay={120}>
                <p className="kicker text-ember">Official Channels</p>
                <h2 className="mt-1 font-marker text-4xl text-cream">Where We Can Be Found</h2>
                <p className="mt-2 text-base text-muted-cream">
                  Follow live festival announcements, browse open stage tools, or visit us at the main campus pavilion.
                </p>

                <ul className="mt-6 grid gap-3.5">
                  {WHERE_TO_FIND_US.map((channel) => {
                    const Icon = channel.icon
                    const c = accent(channel.color)
                    return (
                      <li key={channel.id}>
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={channel.external ? 'noopener noreferrer' : undefined}
                          className="group flex items-center gap-4 rounded-xl border border-cream/10 bg-dark-panel p-4 transition-all hover:-translate-y-0.5 hover:border-ember/60 hover:shadow-lg"
                        >
                          <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-xl text-xl', c.bg, c.on)}>
                            <Icon aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-ui text-lg font-bold uppercase tracking-wide text-cream">
                              {channel.label}
                            </span>
                            <span className="block truncate text-sm font-medium text-ember">{channel.detail}</span>
                            <span className="block truncate text-xs text-muted-cream">{channel.note}</span>
                          </span>
                          <LuArrowUpRight
                            aria-hidden="true"
                            className="size-5 shrink-0 text-muted-cream transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cream"
                          />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>

              <Reveal delay={200}>
                <div className="rounded-xl border border-cream/15 bg-dark-panel p-6">
                  <h3 className="font-ui text-lg font-bold uppercase tracking-wider text-gold-light">
                    Main Venue &amp; Dates
                  </h3>
                  <p className="mt-3 flex items-start gap-2.5 text-sm text-cream">
                    <LuMapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ember" />
                    <span>{CLUB.location}</span>
                  </p>
                  <p className="mt-2.5 flex items-start gap-2.5 text-sm text-muted-cream">
                    <LuClock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-light" />
                    <span>{CLUB.meetups}</span>
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_FORM.recipientEmail, setCopiedEmail)}
                      className="btn btn-dark btn-sm border border-cream/20"
                    >
                      {copiedEmail ? <LuCheck aria-hidden="true" className="size-4 text-green-light" /> : <LuCopy aria-hidden="true" className="size-4" />}
                      {copiedEmail ? 'Email Copied!' : `Copy ${CONTACT_FORM.recipientEmail}`}
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      </SectionContext>
    </>
  )
}
