/**
 * /services/[slug]/[location] — Service × Location cross-product pages.
 * 25 services × 201 locations = 5,025 unique SEO pages.
 * Highly optimized for search engines and high-intent query capture.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { SERVICES, getServiceBySlug, getServiceFAQs } from '@/lib/constants/services'
import { ALL_LOCATIONS, getLocationBySlug, getLocationFullName } from '@/lib/constants/locations'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
import { ServiceJsonLd, LocalBusinessJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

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

  // Same service, other locations
  const otherLocations = ALL_LOCATIONS
    .filter(l => l.slug !== location)
    .slice(0, 16)
    .map(l => ({
      label: `${service.shortName} in ${l.name}`,
      href: `/services/${slug}/${l.slug}`,
    }))

  // Same location, other services
  const otherServices = SERVICES
    .filter(s => s.slug !== slug)
    .slice(0, 12)
    .map(s => ({
      label: `${s.shortName} in ${loc.name}`,
      href: `/services/${s.slug}/${location}`,
    }))

  return (
    <>
      <ServiceJsonLd name={`${service.name} in ${fullName}`} description={service.description} areaServed={fullName} />
      <LocalBusinessJsonLd areaServed={fullName} />
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: service.name, href: `/services/${slug}` },
            { label: loc.name, href: `/services/${slug}/${location}` },
          ]} />
          <div className="hero-chip">✦ {service.shortName} • {loc.name} ✦</div>
          <h1>Best <em>{service.name}</em> in {fullName}</h1>
          <p>Premier {service.name.toLowerCase()} services in {fullName}. 15+ years of royal heritage expertise, luxury venue access, bespoke decor & flawless execution.</p>
          <div className="stats-row">
            <div className="stat-item"><span className="stat-num">15+</span><span className="stat-label">Years Heritage</span></div>
            <div className="stat-item"><span className="stat-num">500+</span><span className="stat-label">Successful Events</span></div>
            <div className="stat-item"><span className="stat-num">4.9 ★</span><span className="stat-label">Client Rating</span></div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>Professional {service.name} Management in {fullName}</h2>
            <p>{service.longDescription}</p>

            <h3>Why Hire Perfecplan for {service.name} in {fullName}?</h3>
            <p>Planning an event in {fullName} requires deep local knowledge, vendor relationships, and seamless on-ground coordination. Perfecplan brings over 15 years of industry experience, ensuring your celebration is executed with unmatched perfection.</p>
            <ul>
              <li><strong>Local Venue Expertise:</strong> Access to premier farmhouses, banquet halls, and luxury outdoor lawns in {loc.name} and {loc.region}.</li>
              <li><strong>Curated Themes & Floral Decor:</strong> Tailored royal, pastel, modern, or traditional Rajasthani/Punjabi setups designed specifically for your event.</li>
              <li><strong>Multi-Cuisine Catering:</strong> Mouthwatering vegetarian, non-vegetarian, and live food counters with strict quality standards.</li>
              <li><strong>Complete Entertainment Coordination:</strong> Professional DJs, live bands, dhol players, celebrity artists, and sound-light setups.</li>
              <li><strong>End-to-End Budget Optimization:</strong> Transparent pricing packages with zero hidden costs, customized to your exact budget requirements.</li>
            </ul>

            <h3>Our {service.name} Process in {loc.name}</h3>
            <ol>
              <li><strong>Initial Consultation:</strong> We discuss your vision, estimated guest count, theme preferences, and target budget for {fullName}.</li>
              <li><strong>Venue & Concept Selection:</strong> Shortlisting ideal locations and drafting a 3D visual concept layout.</li>
              <li><strong>Vendor Booking & Coordination:</strong> Securing top decorators, caterers, photographers, and artists.</li>
              <li><strong>On-Ground Execution:</strong> Our lead curators manage timing, guest flow, and vendor coordination on the event day so you can enjoy stress-free.</li>
            </ol>

            {loc.isDestination && (
              <>
                <h3>Destination {service.name} Planning in {loc.name}</h3>
                <p>{loc.name} is one of India&apos;s most magical destinations for {service.name.toLowerCase()}. Our team handles all travel logistics, guest accommodation, hospitality desks, and multi-day function schedules to deliver an unforgettable destination event in {loc.state}.</p>
              </>
            )}
          </div>
        </div>
      </section>

      <CTABanner serviceName={service.name} locationName={fullName} />

      <FAQSection faqs={faqs} title={`Frequently Asked Questions — ${service.name} in ${fullName}`} />

      <InternalLinks
        title={`${service.shortName} in Nearby Locations`}
        links={otherLocations}
      />

      <InternalLinks
        title={`Other Event Services in ${loc.name}`}
        links={otherServices}
      />
    </>
  )
}
