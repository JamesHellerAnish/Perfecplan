/**
 * /services/[slug]/[location] — Service × Location cross-product pages.
 * 25 services × 201 locations = 5,025 unique SEO pages.
 * Highly optimized for search engines and high-intent query capture.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { SERVICES, getServiceBySlug, getServiceFAQs } from '@/lib/constants/services'
import { ALL_LOCATIONS, getLocationBySlug, getNearbyLocations, getLocationFullName } from '@/lib/constants/locations'
import { LOCATION_PHOTOS } from '@/lib/constants/placePhotos'
import { VENUE_PHOTOS } from '@/lib/constants/venuePhotos'
import { nextAfter } from '@/lib/related'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { PageHero, HERITAGE_STATS } from '@/components/seo/PageHero'
import { PlacePhotos } from '@/components/seo/PlacePhotos'
import { Highlights, Steps } from '@/components/seo/Highlights'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ServiceJsonLd, LocalBusinessJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'

interface Props {
  params: Promise<{ slug: string; location: string }>
}

export async function generateStaticParams() {
  const params: { slug: string; location: string }[] = []
  for (const service of SERVICES) {
    for (const loc of ALL_LOCATIONS) {
      params.push({ slug: service.slug, location: loc.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, location } = await params
  const service = getServiceBySlug(slug)
  const loc = getLocationBySlug(location)
  if (!service || !loc) return {}

  const fullName = getLocationFullName(loc)

  // SEO Optimized Title & Description with Intent Keywords
  const title = `Best ${service.name} in ${fullName} — Rates & Packages | Perfecplan`
  const description = `Looking for top-rated ${service.name.toLowerCase()} in ${fullName}? Perfecplan offers end-to-end event management, decor, catering & venues. 15+ years legacy. Get free quotes.`

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/services/${slug}/${location}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/services/${slug}/${location}`,
      type: 'website',
      siteName: 'Perfecplan',
      images: [OG_IMAGE],
    },
    keywords: [
      `${service.shortName.toLowerCase()} in ${loc.name}`,
      `best ${service.shortName.toLowerCase()} in ${loc.name}`,
      `${service.name.toLowerCase()} charges ${loc.name}`,
      `${service.name.toLowerCase()} cost ${loc.name}`,
      `${service.shortName.toLowerCase()} near me ${loc.name}`,
      `${service.name.toLowerCase()} packages ${loc.name}`,
      `top event planners in ${fullName}`,
      `wedding organisers in ${fullName}`,
      `shaadi planner ${loc.name}`,
      ...service.keywords.map(k => `${k} ${loc.name}`),
    ],
  }
}

export default async function ServiceLocationPage({ params }: Props) {
  const { slug, location } = await params
  const service = getServiceBySlug(slug)
  const loc = getLocationBySlug(location)
  if (!service || !loc) notFound()

  const fullName = getLocationFullName(loc)
  const faqs = getServiceFAQs(service, fullName)
  const venues = VENUE_PHOTOS[loc.slug]
  const photos = venues ?? LOCATION_PHOTOS[loc.slug] ?? []
  const shortLower = service.shortName.toLowerCase()

  // Same service, next locations in the list
  const nearby = getNearbyLocations(loc, 6).map(l => ({
    label: l.name,
    href: `/services/${slug}/${l.slug}`,
  }))

  // Same location, next services in the list
  const otherServices = nextAfter(SERVICES, SERVICES.indexOf(service), 6).map(s => ({
    label: s.shortName,
    href: `/services/${s.slug}/${location}`,
  }))

  return (
    <>
      <ServiceJsonLd name={`${service.name} in ${fullName}`} description={service.description} areaServed={fullName} />
      <LocalBusinessJsonLd areaServed={fullName} />
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        photo={photos[0]}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: service.name, href: `/services/${slug}` },
            { label: loc.name, href: `/services/${slug}/${location}` },
          ]} />
        }
        chip={`${service.shortName} · ${loc.name}`}
        title={<>Best <em>{service.name}</em> in {fullName}</>}
        lead={`Premier ${service.name.toLowerCase()} in ${fullName} — 15+ years of heritage expertise, luxury venue access, bespoke decor and flawless execution.`}
        stats={HERITAGE_STATS}
      />

      <section className="content-section">
        <div className="container">
          <div className="content-body" data-anim="up">
            <h2>Professional {service.name} Management in {fullName}</h2>
            <p>{service.longDescription}</p>
            {loc.isDestination && (
              <p>
                {loc.name} is one of India&apos;s most magical destinations for {service.name.toLowerCase()}. We
                handle travel logistics, guest stays, hospitality desks and multi-day function schedules
                across {loc.state}.
              </p>
            )}
          </div>

          <PlacePhotos ids={photos} city={venues || photos.some(p => p.includes(loc.slug)) ? loc.name : loc.city} />

          <Highlights
            title={<>Why hire Perfecplan in {loc.name}?</>}
            items={[
              { icon: 'fas fa-map-marked-alt', title: 'Local venue access', text: `Farmhouses, banquets and lawns in ${loc.name} and ${loc.region}.` },
              { icon: 'fas fa-spa', title: 'Curated themes & florals', text: 'Royal, pastel, modern or traditional setups.' },
              { icon: 'fas fa-utensils', title: 'Multi-cuisine catering', text: 'Veg, non-veg and live counters.' },
              { icon: 'fas fa-music', title: 'Entertainment', text: 'DJs, live bands, dhol and celebrity artists.' },
              { icon: 'fas fa-wallet', title: 'Transparent budgets', text: 'Packages built to your number, no hidden costs.' },
              { icon: 'fas fa-user-check', title: 'On-ground team', text: 'Lead curators run the day so you can enjoy it.' },
            ]}
          />

          <Steps
            title={<>Our {shortLower} process in {loc.name}</>}
            items={PROCESS_STEPS}
          />
        </div>
      </section>

      <CTABanner serviceName={service.name} locationName={fullName} />

      <FAQSection faqs={faqs} title={`${service.name} in ${fullName} — FAQ`} />

      <RelatedLinks
        groups={[
          {
            title: `${service.shortName} nearby`,
            links: nearby,
            more: { label: `All ${shortLower} locations`, href: `/services/${slug}` },
          },
          {
            title: `More in ${loc.name}`,
            links: otherServices,
            more: { label: `All services in ${loc.name}`, href: `/wedding-planner-in/${location}` },
          },
        ]}
      />
    </>
  )
}

const PROCESS_STEPS = [
  { title: 'Consultation', text: 'Your vision, guest count, theme and budget.' },
  { title: 'Venue & concept', text: 'Shortlisted venues and a 3D concept layout.' },
  { title: 'Vendors booked', text: 'Decor, catering, photography and artists.' },
  { title: 'Event day', text: 'We run timing, guest flow and vendors.' },
]
