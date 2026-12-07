import { useMemo, useState } from 'react'
import {
  LuArrowLeft,
  LuCheck,
  LuCircleAlert,
  LuCopy,
  LuLoaderCircle,
  LuMail,
  LuPhone,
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
  'mt-1.5 block w-full rounded-lg border-2 border-cream-panel bg-cream/60 px-3.5 py-2.5 text-ink placeholder:text-muted/75 transition-colors hover:border-muted focus:border-blue focus:bg-paper-light focus:outline-none'

function buildRegistrationSummary(form) {
  return [
    `Name: ${form.name}`,
    `Confirmation Sent To: ${form.email}`,
    `Phone / WhatsApp: ${form.phone || 'Not provided'}`,
    `Organization / College: ${form.department || 'Not provided'}`,
    `Role / Year: ${form.year}`,
    `Registration Type: ${form.inquiryType}`,
    `Event: ${form.event || 'Full 3-Day Festival Pass'}`,
    `Tracks: ${form.tracks.length ? form.tracks.join(', ') : 'None selected'}`,
    `Stage Pass / Handle: ${form.handle || 'Not provided'}`,
    form.message.trim() ? `Notes: ${form.message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')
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
      ? `Registering my custom Stage Pass (${prefilledPass}) for LuminaFest 2026.`
      : '',
  }))

  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedId, setCopiedId] = useState('')

  const summaryText = useMemo(() => buildRegistrationSummary(form), [form])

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
    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    if (!cleanName || !cleanEmail || !cleanEmail.includes('@')) {
      setErrorMsg('Please enter your full name and a valid email address to receive your confirmation.')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    const brevoPayload = {
      name: cleanName,
      email: cleanEmail,
      phone: form.phone || 'Not provided',
      department: form.department || 'Not provided',
      year: form.year,
      inquiryType: form.inquiryType,
      event: form.event,
      tracks: form.tracks.length ? form.tracks.join(', ') : 'None selected',
      handle: form.handle || 'Not provided',
      message: form.message.trim(),
    }

    try {
      const brevoRes = await fetch(CONTACT_FORM.brevoEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(brevoPayload),
      })
      const brevoData = await brevoRes.json().catch(() => ({}))
      if (!brevoRes.ok || !brevoData.ok) {
        throw new Error(brevoData.error || `Confirmation email service responded ${brevoRes.status}`)
      }
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setErrorMsg(
        err?.message
          ? `Could not send confirmation email: ${err.message}`
          : 'Could not reach the Brevo mail service. Please check your connection or contact us directly.',
      )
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
                kicker="Registration & Direct Contact"
                title="Register for LuminaFest"
                intro={`Submit your registration below to receive an instant confirmation email from ${CLUB.contactEmail}, or reach us directly by email or phone.`}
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
        <section aria-label="Registration form and contact channels" className="tone-dark bg-dark relative py-14 text-muted-cream sm:py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.3fr_0.85fr] lg:items-start">
            {/* LEFT: Event Registration Form -> sends confirmation email to registrant only */}
            <Reveal>
              <PaperCard surface="paper" innerClassName="p-6 sm:p-9">
                {status === 'sent' ? (
                  <div role="status" className="py-6 text-center">
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-green text-cream shadow-md">
                      <LuSparkles aria-hidden="true" className="size-8" />
                    </div>
                    <h2 className="mt-5 font-sans text-3xl font-black text-ink">Registration Successful!</h2>
                    <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-muted">
                      Your registration is confirmed. We sent your confirmation email to{' '}
                      <span className="font-semibold text-ink">{form.email}</span> via Brevo.
                    </p>

                    <div className="mx-auto mt-6 max-w-lg rounded-xl border border-ink/10 bg-cream p-4 text-left text-xs text-ink">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue">Registration Receipt</p>
                      <pre className="mt-2 whitespace-pre-wrap font-mono text-[0.75rem] leading-relaxed text-ink">
                        {summaryText}
                      </pre>
                    </div>

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setStatus('idle')
                          setForm((prev) => ({ ...prev, message: '' }))
                        }}
                        className="btn btn-red btn-sm"
                      >
                        Register Another Guest
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue">
                          Automated Registration Mailer
                        </p>
                        <h2 className="font-sans text-2xl font-black text-ink">Complete Your Registration</h2>
                      </div>
                      <span className="rounded-full border border-cream-panel bg-cream px-3 py-1 font-mono text-xs font-semibold text-ink">
                        Confirmation sent to your email
                      </span>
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
                          Registration Type <span className="text-red-bright">*</span>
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
                        Notes or Accessibility Requests (Optional)
                      </label>
                      <textarea
                        id="cf-msg"
                        name="message"
                        rows={3}
                        placeholder="Share team members, project details, or questions..."
                        value={form.message}
                        onChange={(e) => updateField('message', e.target.value)}
                        className={inputCls}
                      />
                    </div>

                    {errorMsg && (
                      <div role="alert" className="flex items-start gap-2.5 rounded-xl border-2 border-red-bright bg-note-pink p-4 text-sm text-ink">
                        <LuCircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-bright" />
                        <p className="font-medium">{errorMsg}</p>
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
                            Sending Confirmation…
                          </>
                        ) : (
                          <>
                            <LuSend aria-hidden="true" className="size-4" />
                            Complete Registration
                          </>
                        )}
                      </button>

                      <p className="text-xs font-medium text-muted">
                        Confirmation is emailed directly to <span className="font-semibold text-ink">your inbox</span>.
                      </p>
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
