/**
 * /venues — Venue index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { VENUES } from '@/lib/constants/venues'
import { PageHero } from '@/components/seo/PageHero'

export const metadata: Metadata = {
  title: 'Wedding Venues — Farmhouses & Banquet Halls | Perfecplan',
  description: 'Explore Perfecplan\'s exclusive associated venues — luxury farmhouses and banquet halls in Delhi NCR for weddings and events.',
  alternates: { canonical: `${SITE_URL}/venues` },
}

export default function VenuesIndex() {
  return (
    <>
      <PageHero
        photo="venues/farmhouse"
        chip="Exclusive venues"
        title={<>Our Associated <em>Venues</em></>}
        lead="Handpicked luxury farmhouses and event spaces for your celebrations in Delhi NCR."
      />

      <section className="hub-section">
        <div className="container">
          <div className="hub-grid hub-grid--wide" data-anim="stagger">
            {VENUES.map(venue => (
              <Link key={venue.slug} href={`/venues/${venue.slug}`} className="hub-card hub-card--venue">
                {venue.images[0] && <img src={venue.images[0]} alt="" loading="lazy" className="hub-card-img" />}
                <h2>{venue.name}</h2>
                <p className="hub-card-meta">
                  <i className="fas fa-map-marker-alt" aria-hidden="true" /> {venue.location} · {venue.capacity}
                </p>
                <p>{venue.description}</p>
                <span className="hub-tags">
                  {venue.amenities.slice(0, 4).map(a => (
                    <span key={a} className="tag">{a}</span>
                  ))}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
