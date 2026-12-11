/**
 * CTA card — appears on all SEO pages to drive conversions.
 */
import Link from 'next/link'
import { WHATSAPP_LINK, PHONE_LINK, CALENDLY_URL } from '@/lib/config'

export function CTABanner({ serviceName, locationName }: { serviceName?: string; locationName?: string }) {
  const context = serviceName && locationName
    ? `${serviceName} in ${locationName}`
    : serviceName || locationName || 'your dream event'

  const heading = !serviceName && locationName ? `Get a free quote in ${context}` : `Get a free quote for ${context}`
  const waText = encodeURIComponent(`Hi Perfecplan! I'm interested in ${context}. Please share details.`)

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card" data-anim="zoom">
          <span className="cta-ornament" aria-hidden="true">✦</span>
          <h2>{heading}</h2>
          <p>Free 30-minute consultation — we reply on WhatsApp within the hour.</p>
          <div className="cta-buttons">
            <Link href={`${WHATSAPP_LINK}?text=${waText}`} target="_blank" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp" /> WhatsApp Us
            </Link>
            <Link href={PHONE_LINK} className="btn btn-ghost">
              <i className="fas fa-phone-alt" /> Call
            </Link>
            <Link href={CALENDLY_URL} target="_blank" className="btn btn-ghost">
              <i className="fas fa-calendar-check" /> Book a call
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
