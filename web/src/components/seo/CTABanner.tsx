/**
 * CTA banner component — appears on all SEO pages to drive conversions.
 */
import Link from 'next/link'
import { WHATSAPP_LINK, PHONE_LINK, CALENDLY_URL } from '@/lib/config'

export function CTABanner({ serviceName, locationName }: { serviceName?: string; locationName?: string }) {
  const context = serviceName && locationName
    ? `${serviceName} in ${locationName}`
    : serviceName || locationName || 'your dream event'

  const waText = encodeURIComponent(`Hi Perfecplan! I'm interested in ${context}. Please share details.`)

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <h2>Ready to Plan {context}?</h2>
          <p>Book a free 30-minute consultation with our expert team. We&apos;ll help you plan every detail.</p>
          <div className="cta-buttons">
            <Link href={`${WHATSAPP_LINK}?text=${waText}`} target="_blank" className="btn btn-whatsapp">
              <i className="fab fa-whatsapp" /> WhatsApp Us
            </Link>
            <Link href={PHONE_LINK} className="btn btn-call">
              <i className="fas fa-phone-alt" /> Call Now
            </Link>
            <Link href={CALENDLY_URL} target="_blank" className="btn btn-calendar">
              <i className="fas fa-calendar-check" /> Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
