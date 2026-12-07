/*
 * Serverless API route for Brevo (https://www.brevo.com) automated emails.
 * Deployable directly on Vercel (/api/brevo-email) or adapted to any Node host.
 *
 * Required environment variables (NEVER expose these in client-side code):
 *   BREVO_API_KEY      - Your Brevo v3 API key (xkeysib-...)
 *   BREVO_SENDER_EMAIL - Verified sender in Brevo (defaults to vinnv902@gmail.com)
 *   BREVO_SENDER_NAME  - Sender display name (defaults to LuminaFest 2026)
 *   BREVO_LIST_ID      - Optional numeric Brevo Contact List ID for auto-sync
 *   ALLOWED_ORIGIN     - Optional CORS origin (defaults to '*')
 */

const BREVO_SMTP_URL = 'https://api.brevo.com/v3/smtp/email'
const BREVO_CONTACTS_URL = 'https://api.brevo.com/v3/contacts'

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function brevoPost(url, apiKey, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || `Brevo API error ${res.status}`)
    err.status = res.status
    throw err
  }
  return data
}

export default async function handler(req, res) {
  const origin = process.env.ALLOWED_ORIGIN || '*'
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) {
    return res.status(501).json({
      ok: false,
      error: 'BREVO_API_KEY is not configured on the server yet.',
    })
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'vinnv902@gmail.com'
  const senderName = process.env.BREVO_SENDER_NAME || 'LuminaFest 2026'
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

  try {
    // Mode B: Direct outreach emails sent to one or more people
    if (body.mode === 'outbound') {
      const recipients = Array.isArray(body.recipients)
        ? body.recipients.map((e) => String(e).trim()).filter(Boolean)
        : []
      const subject = String(body.subject || '').trim()
      const message = String(body.message || '').trim()

      if (!recipients.length || !subject || !message) {
        return res.status(400).json({ ok: false, error: 'Recipients, subject, and message are required.' })
      }

      const htmlContent = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#0f172a;color:#f1f5f9;border-radius:12px;">
          <p style="margin:0 0 12px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#22d3ee;font-weight:700;">LuminaFest 2026</p>
          <div style="white-space:pre-line;line-height:1.6;font-size:15px;color:#e2e8f0;">${escapeHtml(message)}</div>
          <hr style="margin:24px 0;border:none;border-top:1px solid #334155;" />
          <p style="margin:0;font-size:12px;color:#94a3b8;">Sent from ${escapeHtml(senderEmail)} · Contact: +91 93802 94998</p>
        </div>
      `

      const result = await brevoPost(BREVO_SMTP_URL, apiKey, {
        sender: { name: senderName, email: senderEmail },
        to: recipients.map((email) => ({ email })),
        replyTo: { name: senderName, email: senderEmail },
        subject,
        htmlContent,
      })

      return res.status(200).json({ ok: true, provider: 'brevo', messageId: result.messageId || null })
    }

    // Mode A: Visitor filled out the form -> notify organizer AND auto-email the visitor
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || 'Not provided').trim()
    const department = String(body.department || 'Not provided').trim()
    const year = String(body.year || 'Guest').trim()
    const inquiryType = String(body.inquiryType || 'Event Registration').trim()
    const eventName = String(body.event || 'Full 3-Day Festival Pass').trim()
    const tracks = String(body.tracks || 'None selected').trim()
    const handle = String(body.handle || 'Not provided').trim()
    const message = String(body.message || '').trim()
    const notifyInbox = String(body.notifyInbox || senderEmail).trim()

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' })
    }

    // 1. Send automated confirmation email FROM you TO the person who filled the form
    const visitorHtml = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:28px;background:#070b12;color:#f1f5f9;border-radius:16px;border:1px solid #1e293b;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#22d3ee;font-weight:700;">LuminaFest 2026 · Confirmation</p>
        <h1 style="margin:8px 0 14px;font-size:24px;color:#ffffff;">Thanks for reaching out, ${escapeHtml(name)}!</h1>
        <p style="margin:0 0 18px;line-height:1.6;color:#cbd5e1;font-size:15px;">
          We have received your <strong>${escapeHtml(inquiryType)}</strong> details for <strong>${escapeHtml(eventName)}</strong>. Our team will get back to you shortly.
        </p>
        <div style="background:#0f172a;padding:16px;border-radius:12px;border:1px solid #1e293b;font-size:13px;line-height:1.7;color:#e2e8f0;">
          <div><strong>Selected Event:</strong> ${escapeHtml(eventName)}</div>
          <div><strong>Tracks:</strong> ${escapeHtml(tracks)}</div>
          <div><strong>Phone:</strong> ${escapeHtml(phone)}</div>
          <div><strong>Pass / Reference:</strong> ${escapeHtml(handle)}</div>
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#94a3b8;">
          Need immediate assistance? Reply directly to <a href="mailto:${escapeHtml(senderEmail)}" style="color:#22d3ee;">${escapeHtml(senderEmail)}</a> or call <strong>+91 93802 94998</strong>.
        </p>
      </div>
    `

    const visitorMailPromise = brevoPost(BREVO_SMTP_URL, apiKey, {
      sender: { name: senderName, email: senderEmail },
      to: [{ email, name }],
      replyTo: { name: senderName, email: senderEmail },
      subject: `Confirmation: ${inquiryType} — ${eventName} (${senderName})`,
      htmlContent: visitorHtml,
    })

    // 2. Send full form details notification TO your Gmail
    const adminHtml = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;border-radius:12px;">
        <h2 style="margin:0 0 14px;color:#be123c;">New Form Submission — ${escapeHtml(inquiryType)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;font-weight:700;">Name</td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Phone</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Organization</td><td>${escapeHtml(department)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Role / Year</td><td>${escapeHtml(year)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Event</td><td>${escapeHtml(eventName)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Tracks</td><td>${escapeHtml(tracks)}</td></tr>
          <tr><td style="padding:6px 0;font-weight:700;">Stage Pass</td><td>${escapeHtml(handle)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:12px;background:#f1f5f9;border-radius:8px;white-space:pre-line;">${escapeHtml(message)}</div>
      </div>
    `

    const adminMailPromise = brevoPost(BREVO_SMTP_URL, apiKey, {
      sender: { name: senderName, email: senderEmail },
      to: [{ email: notifyInbox, name: senderName }],
      replyTo: { email, name },
      subject: `[LuminaFest] ${inquiryType} — ${name}`,
      htmlContent: adminHtml,
    })

    // 3. Optionally add/update contact in Brevo Contacts List (triggers Brevo Automations!)
    const listId = Number(process.env.BREVO_LIST_ID)
    const contactPromise = brevoPost(BREVO_CONTACTS_URL, apiKey, {
      email,
      attributes: {
        FIRSTNAME: name.split(' ')[0] || name,
        LASTNAME: name.split(' ').slice(1).join(' ') || '',
        SMS: phone !== 'Not provided' ? phone : undefined,
        EVENT: eventName,
      },
      ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}),
      updateEnabled: true,
    }).catch(() => null)

    const [visitorRes, adminRes] = await Promise.all([visitorMailPromise, adminMailPromise, contactPromise])

    return res.status(200).json({
      ok: true,
      provider: 'brevo',
      visitorMessageId: visitorRes.messageId || null,
      adminMessageId: adminRes.messageId || null,
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      ok: false,
      error: err.message || 'Brevo request failed',
    })
  }
}
