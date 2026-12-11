/**
 * /venues/[slug] — Individual venue pages.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SITE_URL } from '@/lib/config'
import { VENUES, getVenueBySlug, getAllVenueSlugs } from '@/lib/constants/venues'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageHero } from '@/components/seo/PageHero'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { CTABanner } from '@/components/seo/CTABanner'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'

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
  const type = venue.type.charAt(0).toUpperCase() + venue.type.slice(1)

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Venues', href: '/venues' },
            { label: venue.name, href: `/venues/${slug}` },
          ]} />
        }
        chip={`${type} · ${venue.city}`}
        title={<><em>{venue.name}</em> — {venue.location}</>}
        lead={venue.description}
      />

      <section className="content-section">
        <div className="container">
          {venue.images.length > 0 && (
            <div className="venue-gallery" data-anim="stagger">
              {venue.images.map((img, i) => (
                <img key={img} src={img} alt={`${venue.name} — photo ${i + 1}`} loading={i === 0 ? 'eager' : 'lazy'} />
              ))}
            </div>
          )}
          <div className="venue-facts" data-anim="up">
            <div className="venue-fact">
              <i className="fas fa-users" aria-hidden="true" />
              <span><small>Capacity</small>{venue.capacity}</span>
            </div>
            {venue.mapUrl && (
              <Link href={venue.mapUrl} target="_blank" rel="noopener noreferrer" className="venue-fact venue-fact--link">
                <i className="fas fa-map-marker-alt" aria-hidden="true" />
                <span><small>Location</small>View on Google Maps</span>
              </Link>
            )}
          </div>
          <div className="content-body" data-anim="up">
            <h2>Amenities at {venue.name}</h2>
            <ul className="chip-list chip-list--static">
              {venue.amenities.map(a => (
                <li key={a}><span className="chip">{a}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABanner serviceName={`an event at ${venue.name}`} />

      <FAQSection faqs={faqs} />

      <RelatedLinks
        groups={[{ title: 'Other venues', links: otherVenues, more: { label: 'All venues', href: '/venues' } }]}
      />
    </>
  )
}
