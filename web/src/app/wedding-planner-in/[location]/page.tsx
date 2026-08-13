/**
 * /wedding-planner-in/[location] — Location landing pages.
 * One prerendered page per ALL_LOCATIONS entry (197 at time of writing).
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { ALL_LOCATIONS, getLocationBySlug, getAllLocationSlugs, getLocationFullName, getLocationKeywords, getLocationFAQs } from '@/lib/constants/locations'
import { SERVICES } from '@/lib/constants/services'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
import { LocalBusinessJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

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

  // Service links for this location
  const serviceLinks = SERVICES.map(s => ({
    label: `${s.shortName} in ${loc.name}`,
    href: `/services/${s.slug}/${slug}`,
  }))

  // Other locations
  const otherLocations = ALL_LOCATIONS
    .filter(l => l.slug !== slug && l.region === loc.region)
    .slice(0, 16)
    .map(l => ({
      label: `Wedding Planner in ${l.name}`,
      href: `/wedding-planner-in/${l.slug}`,
    }))

  return (
    <>
      <LocalBusinessJsonLd areaServed={fullName} />
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Locations', href: '/wedding-planner-in' },
            { label: loc.name, href: `/wedding-planner-in/${slug}` },
          ]} />
          <div className="hero-chip">✦ {loc.region} ✦</div>
          <h1>Best Wedding & Event Planner in <em>{fullName}</em></h1>
          <p>Perfecplan brings 15+ years of premium event planning expertise to {fullName}. From dream weddings to corporate galas — we make every celebration extraordinary.</p>
          <div className="stats-row" style={{ marginTop: 32 }}>
            <div className="stat-item"><span className="stat-num">15+</span><span className="stat-label">Years Experience</span></div>
            <div className="stat-item"><span className="stat-num">500+</span><span className="stat-label">Events in {loc.region}</span></div>
            <div className="stat-item"><span className="stat-num">100%</span><span className="stat-label">Client Satisfaction</span></div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>Wedding & Event Planning Services in {fullName}</h2>
            <p>Perfecplan is {fullName}&apos;s most trusted wedding and event management company. Whether you&apos;re planning a grand shaadi with 1000+ guests, an intimate engagement ceremony, a milestone birthday bash, or a professional corporate event — our team delivers flawless execution with a personal touch.</p>

            <h3>Our Services in {loc.name}</h3>
            <ul>
              <li><strong>Wedding Planning</strong> — Complete wedding management from mehendi to reception</li>
              <li><strong>Pre-Wedding Events</strong> — Engagement, roka, sangeet, haldi, mehendi ceremonies</li>
              <li><strong>Birthday Parties</strong> — Themed celebrations for all ages</li>
              <li><strong>Anniversary Celebrations</strong> — Romantic milestones honoured beautifully</li>
              <li><strong>Corporate Events</strong> — Conferences, galas, team outings, product launches</li>
              <li><strong>Festival Parties</strong> — Holi, Diwali, Lohri, and seasonal celebrations</li>
              <li><strong>Destination Weddings</strong> — Multi-day celebrations at stunning venues</li>
            </ul>

            {loc.isDestination && (
              <>
                <h3>Destination Wedding in {loc.name}</h3>
                <p>{loc.name} is one of India&apos;s most sought-after destination wedding locations. Perfecplan has extensive experience coordinating destination weddings in {loc.state}, with trusted local vendors, venue partnerships, and logistics expertise. From palace weddings to beachside ceremonies, we make your {loc.name} dream wedding a reality.</p>
              </>
            )}

            <h3>Why Choose Perfecplan in {fullName}?</h3>
            <ul>
              <li>Local vendor network with vetted, reliable partners in {loc.region}</li>
              <li>Venue access — farmhouses, banquet halls, resorts, and outdoor spaces</li>
              <li>Budget-flexible packages from ₹50,000 to ₹50+ Lakhs</li>
              <li>Dedicated on-ground team for day-of coordination</li>
              <li>15+ years of experience with 500+ successful events</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABanner locationName={fullName} />

      <FAQSection faqs={faqs} title={`Event Planning in ${fullName} — FAQ`} />

      <InternalLinks
        title={`Services Available in ${loc.name}`}
        links={serviceLinks.slice(0, 12)}
      />

      <InternalLinks
        title={`Event Planners in Other ${loc.region} Locations`}
        links={otherLocations}
      />
    </>
  )
}
