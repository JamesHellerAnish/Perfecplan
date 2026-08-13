/**
 * Contact form handler — replaces design3/send-mail.php.
 *
 * Returns the same JSON shape the original PHP endpoint did:
 *   { status: 'success' | 'error', message: string }
 *
 * Email is sent through Resend's REST API (no npm dependency — plain fetch).
 * Required env vars on Vercel:
 *   RESEND_API_KEY     — https://resend.com/api-keys
 *   CONTACT_TO_EMAIL   — optional, defaults to the address below
 *   CONTACT_FROM_EMAIL — optional, must be on a domain verified with Resend
 *
 * Unlike the PHP version (which reported success even when mail() failed),
 * this route only reports success when the provider accepted the message.
 */

import { EMAIL } from '@/lib/config'

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || EMAIL
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Perfecplan Website <noreply@perfecplan.in>'

const FALLBACK_MESSAGE =
  'We could not send your message right now. Please WhatsApp us on +91 99109 47123 — we reply within the hour.'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function json(status: 'success' | 'error', message: string, httpStatus = 200) {
  return Response.json({ status, message }, { status: httpStatus })
}

function buildEmailHtml(fields: {
  name: string
  email: string
  phone: string
  event: string
  message: string
}) {
  const row = (label: string, value: string, extraStyle = '') => `
    <div style="margin-bottom:20px">
      <span style="font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#8B1A2B;font-weight:700;margin-bottom:4px;display:block">${label}</span>
      <div style="font-size:16px;color:#2B1B17;font-weight:500;background:#FFF0F2;padding:10px 14px;border-radius:8px;border-left:3px solid #C9A96E;${extraStyle}">${value}</div>
    </div>`

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return `<!DOCTYPE html>
<html>
  <body style="font-family:Helvetica,Arial,sans-serif;background-color:#FFFDF8;margin:0;padding:20px;color:#4A2C2C">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(139,26,43,0.1);border:1px solid #FFE8EC">
      <div style="background:linear-gradient(135deg,#8B1A2B 0%,#C41E3A 100%);padding:30px 20px;text-align:center;color:#ffffff">
        <h1 style="margin:0;font-size:24px;font-weight:700;letter-spacing:1px">&#10022; Perfecplan Inquiry &#10022;</h1>
        <p style="margin:6px 0 0;font-size:14px;color:#F5D0D6">New Shaadi Season &amp; Event Lead from Website</p>
      </div>
      <div style="padding:30px 24px">
        ${row('Client Name', escapeHtml(fields.name))}
        ${row('Email Address', `<a href="mailto:${escapeHtml(fields.email)}" style="color:#8B1A2B;text-decoration:none">${escapeHtml(fields.email)}</a>`)}
        ${row('Phone Number', fields.phone ? escapeHtml(fields.phone) : 'Not Provided')}
        ${row('Event Type', escapeHtml(fields.event))}
        ${row('Message / Dream Event Details', escapeHtml(fields.message), 'white-space:pre-wrap')}
      </div>
      <div style="background-color:#FFF0F2;padding:16px;text-align:center;font-size:12px;color:#8A6A6A;border-top:1px solid #FFE8EC">
        Submitted on ${submittedAt} IST via perfecplan.in
      </div>
    </div>
  </body>
</html>`
}

export async function POST(request: Request) {
  let body: Record<string, unknown>

  try {
    const contentType = request.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      body = await request.json()
    } else {
      body = Object.fromEntries(await request.formData())
    }
  } catch {
    return json('error', 'Could not read the submitted form. Please try again.', 400)
  }

  const str = (key: string) => (typeof body[key] === 'string' ? (body[key] as string).trim() : '')

  const name = str('name')
  const email = str('email')
  const phone = str('phone')
  const event = str('event') || 'General Inquiry'
  const message = str('message') || 'N/A'

  if (!name || !email || !message || message === 'N/A') {
    return json('error', 'Please fill in all required fields (Name, Email, Message).', 400)
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return json('error', 'Please provide a valid email address.', 400)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set — lead not delivered:', { name, email, phone, event })
    return json('error', FALLBACK_MESSAGE, 503)
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `New Event Inquiry: ${name} (${event})`,
        html: buildEmailHtml({ name, email, phone, event, message }),
      }),
    })

    if (!res.ok) {
      console.error('[contact] Resend rejected the message:', res.status, await res.text())
      return json('error', FALLBACK_MESSAGE, 502)
    }
  } catch (err) {
    console.error('[contact] Failed to reach the email provider:', err)
    return json('error', FALLBACK_MESSAGE, 502)
  }

  return json(
    'success',
    'Thank you! Your message has been sent successfully. Pragati will get back to you shortly.',
  )
}
