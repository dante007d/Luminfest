import nodemailer from 'nodemailer'

/*
 * Serverless API route for Brevo automated registration confirmation emails
 * (works on Vercel and local Vite dev / preview servers).
 *
 * Supports BOTH:
 *   1) Brevo SMTP Relay (smtp-relay.brevo.com:587) via BREVO_SMTP_USER + BREVO_SMTP_PASS (xsmtpsib-...)
 *   2) Brevo REST API v3 via BREVO_API_KEY (xkeysib-...)
 *
 * Sends the successful registration email ONLY to the registrant's email address
 * (from BREVO_SENDER_EMAIL), NOT to the organizer inbox.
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

async function brevoRestPost(url, apiKey, body) {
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

function createSmtpTransporter() {
  const pass = process.env.BREVO_SMTP_PASS
  if (!pass) return null
  const host = process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com'
  const port = Number(process.env.BREVO_SMTP_PORT) || 587
  const user = process.env.BREVO_SMTP_USER || ''
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
}

async function sendMailUnified({ transporter, apiKey, senderName, senderEmail, to, replyTo, subject, htmlContent }) {
  if (transporter) {
    const info = await transporter.sendMail({
      from: `"${senderName}" <${senderEmail}>`,
      to: to.map((t) => (t.name ? `"${t.name}" <${t.email}>` : t.email)).join(', '),
      replyTo: replyTo?.name ? `"${replyTo.name}" <${replyTo.email}>` : replyTo?.email,
      subject,
      html: htmlContent,
    })
    return { messageId: info.messageId || null }
  }

  return brevoRestPost(BREVO_SMTP_URL, apiKey, {
    sender: { name: senderName, email: senderEmail },
    to,
    replyTo,
    subject,
    htmlContent,
  })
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

  const transporter = createSmtpTransporter()
  const apiKey = process.env.BREVO_API_KEY

  if (!transporter && !apiKey) {
    return res.status(501).json({
      ok: false,
      error: 'Brevo credentials are not configured (set BREVO_SMTP_PASS or BREVO_API_KEY).',
    })
  }

  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'vinnv902@gmail.com'
  const senderName = process.env.BREVO_SENDER_NAME || 'LuminaFest 2026'
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}

  try {
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || 'Not provided').trim()
    const department = String(body.department || 'Not provided').trim()
    const year = String(body.year || 'Guest').trim()
    const inquiryType = String(body.inquiryType || 'Event Pass Registration').trim()
    const eventName = String(body.event || 'Full 3-Day Festival Pass').trim()
    const tracks = String(body.tracks || 'None selected').trim()
    const handle = String(body.handle || 'Not provided').trim()
    const message = String(body.message || '').trim()

    if (!name || !email) {
      return res.status(400).json({ ok: false, error: 'Name and email address are required.' })
    }

    const visitorHtml = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:28px;background:#070b12;color:#f1f5f9;border-radius:16px;border:1px solid #1e293b;">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#22d3ee;font-weight:700;">LuminaFest 2026 · Registration Successful</p>
        <h1 style="margin:8px 0 14px;font-size:24px;color:#ffffff;">You're successfully registered, ${escapeHtml(name)}!</h1>
        <p style="margin:0 0 18px;line-height:1.6;color:#cbd5e1;font-size:15px;">
          Your <strong>${escapeHtml(inquiryType)}</strong> for <strong>${escapeHtml(eventName)}</strong> is confirmed for Nov 14–16, 2026. Keep this email as your registration receipt.
        </p>
        <div style="background:#0f172a;padding:16px;border-radius:12px;border:1px solid #1e293b;font-size:13px;line-height:1.8;color:#e2e8f0;">
          <div><strong>Registrant:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</div>
          <div><strong>Selected Event:</strong> ${escapeHtml(eventName)}</div>
          <div><strong>Tracks:</strong> ${escapeHtml(tracks)}</div>
          <div><strong>Organization / Role:</strong> ${escapeHtml(department)} · ${escapeHtml(year)}</div>
          <div><strong>Phone:</strong> ${escapeHtml(phone)}</div>
          <div><strong>Stage Pass / Reference:</strong> ${escapeHtml(handle)}</div>
          ${message ? `<div><strong>Notes:</strong> ${escapeHtml(message)}</div>` : ''}
        </div>
        <p style="margin:20px 0 0;font-size:13px;color:#94a3b8;">
          Need help before the event? Email <a href="mailto:${escapeHtml(senderEmail)}" style="color:#22d3ee;">${escapeHtml(senderEmail)}</a> or call <strong>+91 93802 94998</strong>.
        </p>
      </div>
    `

    const visitorRes = await sendMailUnified({
      transporter,
      apiKey,
      senderName,
      senderEmail,
      to: [{ email, name }],
      replyTo: { name: senderName, email: senderEmail },
      subject: `Registration Successful — ${eventName} (${senderName})`,
      htmlContent: visitorHtml,
    })

    if (apiKey) {
      const listId = Number(process.env.BREVO_LIST_ID)
      await brevoRestPost(BREVO_CONTACTS_URL, apiKey, {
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
    }

    return res.status(200).json({
      ok: true,
      provider: transporter ? 'Brevo SMTP' : 'Brevo API',
      recipient: email,
      messageId: visitorRes.messageId || null,
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      ok: false,
      error: err.message || 'Brevo request failed',
    })
  }
}
