/**
 * /wedding-planner-in/[location] — Location landing pages.
 * One prerendered page per ALL_LOCATIONS entry (197 at time of writing).
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { ALL_LOCATIONS, getLocationBySlug, getNearbyLocations, getAllLocationSlugs, getLocationFullName, getLocationKeywords, getLocationFAQs } from '@/lib/constants/locations'
import { SERVICES } from '@/lib/constants/services'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { PageHero } from '@/components/seo/PageHero'
import { PlacePhotos } from '@/components/seo/PlacePhotos'
import { Highlights } from '@/components/seo/Highlights'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { LOCATION_PHOTOS } from '@/lib/constants/placePhotos'
import { VENUE_PHOTOS } from '@/lib/constants/venuePhotos'
import { nextAfter } from '@/lib/related'
import { LocalBusinessJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'

interface Props {
  params: Promise<{ location: string }>
}

export async function generateStaticParams() {
  return getAllLocationSlugs().map(location => ({ location }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location: slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) return {}

  const fullName = getLocationFullName(loc)
  const title = `Best Wedding & Event Planner in ${fullName} — Perfecplan`
  const description = `Looking for a wedding planner in ${fullName}? Perfecplan offers premium event planning — weddings, birthdays, corporate events & more. 15+ years experience. Free consultation.`

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/wedding-planner-in/${slug}` },
    openGraph: { title, description, url: `${SITE_URL}/wedding-planner-in/${slug}`, type: 'website', images: [OG_IMAGE] },
    keywords: getLocationKeywords(loc),
  }
}

export default async function LocationPage({ params }: Props) {
  const { location: slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) notFound()

  const fullName = getLocationFullName(loc)
  const faqs = getLocationFAQs(loc)
  const venues = VENUE_PHOTOS[loc.slug]
  const photos = venues ?? LOCATION_PHOTOS[loc.slug] ?? []
  const network = loc.region === 'Delhi NCR' ? 'Delhi NCR' : loc.state

  // Next locations in the list
  const nearby = getNearbyLocations(loc, 8).map(l => ({
    label: l.name,
    href: `/wedding-planner-in/${l.slug}`,
  }))

  return (
    <>
      <LocalBusinessJsonLd areaServed={fullName} />
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        photo={photos[0]}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Locations', href: '/wedding-planner-in' },
            { label: loc.name, href: `/wedding-planner-in/${slug}` },
          ]} />
        }
        chip={loc.isDestination ? `Destination · ${loc.state}` : 'Delhi NCR'}
        title={<>Best Wedding &amp; Event Planner in <em>{fullName}</em></>}
        lead={`15+ years of premium event planning in ${fullName} — from dream weddings to corporate galas.`}
        stats={[
          { label: 'Years experience', value: '15', suffix: '+' },
          { label: 'Services here', value: String(SERVICES.length) },
          { label: 'Client satisfaction', value: '100', suffix: '%' },
        ]}
      />

      <section className="content-section">
        <div className="container">
          <div className="content-body" data-anim="up">
            <h2>Wedding &amp; Event Planning in {fullName}</h2>
            <p>
              Perfecplan is {fullName}&apos;s trusted wedding and event management company. Whether it&apos;s
              a grand shaadi for 1000+ guests, an intimate engagement, a milestone birthday or a corporate
              event, our team delivers flawless execution with a personal touch.
            </p>
            {loc.isDestination && (
              <p>
                {loc.name} is one of India&apos;s most sought-after destination wedding locations. We
                coordinate destination weddings across {loc.state} with trusted local vendors, venue
                partnerships and full travel logistics — from palace weddings to beachside ceremonies.
              </p>
            )}
          </div>

          <PlacePhotos ids={photos} city={venues || photos.some(p => p.includes(loc.slug)) ? loc.name : loc.city} />

          <Highlights
            title={<>Why choose Perfecplan in {loc.name}?</>}
            items={[
              { icon: 'fas fa-handshake', title: 'Local vendor network', text: `Vetted, reliable partners in ${network}.` },
              { icon: 'fas fa-building', title: 'Venue access', text: 'Farmhouses, banquets, resorts and lawns.' },
              { icon: 'fas fa-wallet', title: 'Every budget', text: 'Packages from ₹50,000 to ₹50+ lakhs.' },
              { icon: 'fas fa-user-check', title: 'On-ground team', text: 'Dedicated day-of coordination.' },
            ]}
          />
        </div>
      </section>

      <section className="svc-pick-section">
        <div className="container">
          <h2 className="section-title" data-anim="up">Services in <em>{loc.name}</em></h2>
          <ul className="svc-pick" data-anim="stagger">
            {SERVICES.map(s => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/${slug}`} className="svc-pick-item">
                  <i className={s.icon} aria-hidden="true" />
                  <span>{s.shortName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner locationName={fullName} />

      <FAQSection faqs={faqs} title={`Event Planning in ${fullName} — FAQ`} />

      <RelatedLinks
        groups={[
          {
            title: `Near ${loc.name}`,
            links: nearby,
            more: { label: 'All locations', href: '/wedding-planner-in' },
          },
        ]}
      />
    </>
  )
}
