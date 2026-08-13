'use client'

/**
 * Contact form — design3 markup (.contact-form / .form-2col / .fg), posting to
 * /api/contact instead of send-mail.php. The response shape is unchanged:
 * { status: 'success' | 'error', message: string }.
 */

import { useState, type FormEvent } from 'react'

type Result = { status: 'success' | 'error'; message: string }

export function ContactForm() {
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setSending(true)
    setResult(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: new FormData(form),
      })
      const data: Result = await res.json()
      setResult(data)
      if (data.status === 'success') form.reset()
    } catch {
      setResult({
        status: 'error',
        message: 'Something went wrong. Please check your connection and try again.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="contact-form reveal" id="contactForm" onSubmit={handleSubmit}>
      <div className="form-2col">
        <div className="fg">
          <input type="text" id="cName" name="name" placeholder="Your Name" required />
        </div>
        <div className="fg">
          <input type="email" id="cEmail" name="email" placeholder="Email Address" required />
        </div>
      </div>
      <div className="form-2col">
        <div className="fg">
          <input type="tel" id="cPhone" name="phone" placeholder="Phone Number" />
        </div>
        <div className="fg">
          <select id="cEvent" name="event" required defaultValue="">
            <option value="" disabled>Event Type</option>
            <option value="Wedding">Shaadi / Wedding</option>
            <option value="Pre-Wedding">Pre-Wedding (Sangeet/Mehendi)</option>
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Corporate">Corporate</option>
            <option value="Festival">Festival / Pool Party</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="fg">
        <textarea
          id="cMsg"
          name="message"
          rows={4}
          placeholder="Tell us about your dream event..."
          required
        />
      </div>
      <button
        type="submit"
        className="btn-fill full"
        id="cSubmit"
        disabled={sending}
        style={result?.status === 'success' ? { background: '#25D366' } : undefined}
      >
        {sending ? (
          <>
            <i className="fas fa-spinner fa-spin" /> Sending...
          </>
        ) : result?.status === 'success' ? (
          <>
            <i className="fas fa-check" /> Sent Successfully!
          </>
        ) : (
          <>
            Send Message <i className="fas fa-paper-plane" />
          </>
        )}
      </button>
      {result && (
        <div
          className="c-response-msg"
          role="status"
          style={{
            display: 'block',
            marginTop: 16,
            padding: '12px 16px',
            borderRadius: 12,
            fontWeight: 600,
            textAlign: 'center',
            fontSize: '0.9rem',
            background: result.status === 'success' ? '#E8F5E9' : '#FFEBEE',
            color: result.status === 'success' ? '#2E7D32' : '#C62828',
            border: `1px solid ${result.status === 'success' ? '#C8E6C9' : '#FFCDD2'}`,
          }}
        >
          {result.message}
        </div>
      )}
    </form>
  )
}
