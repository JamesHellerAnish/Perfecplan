/**
 * /wedding-planner-in — Location index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { getNCRLocations, getDestinationLocations } from '@/lib/constants/locations'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Wedding Planner in Delhi NCR & All India — Perfecplan',
  description: 'Find Perfecplan\'s wedding and event planning services in your area. We serve 200+ locations across Delhi NCR and destination cities.',
  alternates: { canonical: `${SITE_URL}/wedding-planner-in` },
}

export default function LocationsIndex() {
  const ncr = getNCRLocations()
  const destinations = getDestinationLocations()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Our Locations ✦</div>
          <h1>Wedding Planner in <em>Your City</em></h1>
          <p>Serving 200+ locations across Delhi NCR and destination cities. Find a Perfecplan team near you.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <h2 className="section-title">Delhi NCR Locations</h2>
          <div className="internal-links-grid">
            {ncr.map(loc => (
              <Link key={loc.slug} href={`/wedding-planner-in/${loc.slug}`} className="internal-link-card">
                Wedding Planner in {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 0', background: 'var(--color-white)' }}>
        <div className="container">
          <h2 className="section-title">Destination Wedding Locations</h2>
          <div className="internal-links-grid">
            {destinations.map(loc => (
              <Link key={loc.slug} href={`/wedding-planner-in/${loc.slug}`} className="internal-link-card">
                Destination Wedding in {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
