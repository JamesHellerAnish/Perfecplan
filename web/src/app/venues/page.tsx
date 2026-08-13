/**
 * /venues — Venues index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { VENUES } from '@/lib/constants/venues'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Wedding Venues — Farmhouses & Banquet Halls | Perfecplan',
  description: 'Explore Perfecplan\'s exclusive associated venues — luxury farmhouses and banquet halls in Delhi NCR for weddings and events.',
  alternates: { canonical: `${SITE_URL}/venues` },
}

export default function VenuesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Exclusive Venues ✦</div>
          <h1>Our Associated <em>Venues</em></h1>
          <p>Handpicked luxury farmhouses and event spaces for your dream celebrations in Delhi NCR.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="card-grid">
            {VENUES.map(venue => (
              <Link key={venue.slug} href={`/venues/${venue.slug}`} className="card">
                <h3>{venue.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-gold)', marginBottom: 8 }}>
                  <i className="fas fa-map-marker-alt" /> {venue.location} • {venue.capacity}
                </p>
                <p>{venue.description}</p>
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {venue.amenities.slice(0, 4).map(a => (
                    <span key={a} style={{ fontSize: '0.75rem', padding: '4px 10px', background: 'var(--color-blush)', borderRadius: 'var(--radius-full)' }}>
                      {a}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
