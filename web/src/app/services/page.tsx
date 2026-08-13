/**
 * /services — Services index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { SERVICES } from '@/lib/constants/services'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Wedding & Event Planning Services — Perfecplan',
  description: 'Explore all wedding and event planning services by Perfecplan — weddings, birthdays, corporate events, destination weddings, and more in Delhi NCR.',
  alternates: { canonical: `${SITE_URL}/services` },
}

export default function ServicesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Our Services ✦</div>
          <h1>Wedding & Event <em>Services</em></h1>
          <p>From dream weddings to milestone celebrations — explore our complete range of event planning services across Delhi NCR.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="card-grid">
            {SERVICES.map(service => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="card">
                <div className="card-icon"><i className={service.icon} /></div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
