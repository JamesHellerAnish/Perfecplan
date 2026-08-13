/**
 * /venues/[slug] — Individual venue pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/config'
import { VENUES, getVenueBySlug, getAllVenueSlugs } from '@/lib/constants/venues'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllVenueSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const venue = getVenueBySlug(slug)
  if (!venue) return {}

  return {
    title: `${venue.name} — ${venue.type.charAt(0).toUpperCase() + venue.type.slice(1)} for Weddings & Events | Perfecplan`,
    description: venue.description,
    alternates: { canonical: `${SITE_URL}/venues/${slug}` },
    keywords: [`${venue.name} wedding`, `${venue.name} booking`, `${venue.type} ${venue.location}`, `wedding venue ${venue.location}`],
  }
}

export default async function VenuePage({ params }: Props) {
  const { slug } = await params
  const venue = getVenueBySlug(slug)
  if (!venue) notFound()

  const faqs = [
    { question: `How much does it cost to book ${venue.name}?`, answer: `Booking rates for ${venue.name} vary by date and event type. Contact Perfecplan for current rates and availability — we have an exclusive partnership and can offer the best deals.` },
    { question: `What is the capacity of ${venue.name}?`, answer: `${venue.name} can accommodate ${venue.capacity}. The venue has flexible spaces for both intimate gatherings and large celebrations.` },
    { question: `What amenities does ${venue.name} offer?`, answer: `${venue.name} offers: ${venue.amenities.join(', ')}. Additional services can be arranged through Perfecplan.` },
  ]

  const otherVenues = VENUES.filter(v => v.slug !== slug).map(v => ({ label: v.name, href: `/venues/${v.slug}` }))

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Venues', href: '/venues' },
            { label: venue.name, href: `/venues/${slug}` },
          ]} />
          <div className="hero-chip">✦ {venue.type.charAt(0).toUpperCase() + venue.type.slice(1)} ✦</div>
          <h1><em>{venue.name}</em> — {venue.location}</h1>
          <p>{venue.description}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>About {venue.name}</h2>
            <p>{venue.description}</p>

            <h3>Capacity</h3>
            <p><strong>{venue.capacity}</strong></p>

            <h3>Amenities</h3>
            <ul>
              {venue.amenities.map(a => (
                <li key={a}>{a}</li>
              ))}
            </ul>

            {venue.mapUrl && (
              <>
                <h3>Location</h3>
                <p><a href={venue.mapUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-gold)' }}>📍 View on Google Maps →</a></p>
              </>
            )}
          </div>
        </div>
      </section>

      <CTABanner serviceName={`event at ${venue.name}`} />

      <FAQSection faqs={faqs} />

      {otherVenues.length > 0 && (
        <section style={{ padding: '40px 0' }}>
          <div className="container">
            <h2 className="section-title">Other Venues</h2>
            <div className="internal-links-grid">
              {otherVenues.map(v => (
                <a key={v.href} href={v.href} className="internal-link-card">{v.label}</a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
