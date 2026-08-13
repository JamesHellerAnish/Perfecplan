/**
 * /services/[slug] — Individual service landing pages.
 * 25 services × generateStaticParams = 25 unique SEO pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { SERVICES, getServiceBySlug, getAllServiceSlugs, getServiceFAQs } from '@/lib/constants/services'
import { ALL_LOCATIONS } from '@/lib/constants/locations'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
import { ServiceJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}

  const title = `${service.name} in Delhi NCR — Perfecplan | 15+ Years Experience`
  const description = service.description + ' Book a free consultation today with Perfecplan.'

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/services/${slug}` },
    openGraph: { title, description, url: `${SITE_URL}/services/${slug}`, type: 'website', images: [OG_IMAGE] },
    keywords: [...service.keywords, 'Perfecplan', 'Delhi NCR', 'event planner'],
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const faqs = getServiceFAQs(service)

  // Related services — others from the same list
  const relatedServices = SERVICES
    .filter(s => s.slug !== slug)
    .slice(0, 8)
    .map(s => ({ label: s.name, href: `/services/${s.slug}` }))

  // Location links — top 20 locations for this service
  const locationLinks = ALL_LOCATIONS
    .slice(0, 20)
    .map(loc => ({
      label: `${service.shortName} in ${loc.name}`,
      href: `/services/${slug}/${loc.slug}`,
    }))

  return (
    <>
      <ServiceJsonLd name={service.name} description={service.description} />
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: service.name, href: `/services/${slug}` },
          ]} />
          <div className="hero-chip">✦ {service.name} ✦</div>
          <h1>{service.name} in Delhi NCR — <em>Crafted to Perfection</em></h1>
          <p>{service.description}</p>
          <div className="stats-row" style={{ marginTop: 32 }}>
            <div className="stat-item"><span className="stat-num">15+</span><span className="stat-label">Years Experience</span></div>
            <div className="stat-item"><span className="stat-num">500+</span><span className="stat-label">Events Curated</span></div>
            <div className="stat-item"><span className="stat-num">200+</span><span className="stat-label">Venues Network</span></div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>About Our {service.name} Services</h2>
            <p>{service.longDescription}</p>

            <h3>Why Choose Perfecplan for {service.name}?</h3>
            <ul>
              <li><strong>15+ Years of Heritage Expertise</strong> — 2nd-generation event curators who understand Indian celebrations deeply.</li>
              <li><strong>End-to-End Management</strong> — From venue selection and decor to catering, entertainment, and day-of coordination.</li>
              <li><strong>200+ Venue Network</strong> — Exclusive access to Delhi NCR&apos;s best farmhouses, banquet halls, and event spaces.</li>
              <li><strong>Budget-Friendly Packages</strong> — We create extraordinary events at every budget, from ₹50,000 to ₹50+ Lakhs.</li>
              <li><strong>Trusted Vendor Network</strong> — Photographers, DJs, decorators, caterers — all vetted and reliable.</li>
              <li><strong>Personal Touch</strong> — Founded by Pragati Sharma, every event gets hands-on attention from our leadership team.</li>
            </ul>

            <h3>What&apos;s Included in Our {service.name} Package</h3>
            <ul>
              <li>Free 30-minute consultation to understand your vision</li>
              <li>Venue selection and booking coordination</li>
              <li>Custom decor design and installation</li>
              <li>Catering (vegetarian, non-vegetarian, multi-cuisine)</li>
              <li>DJ, live music, and entertainment coordination</li>
              <li>Professional photography and videography</li>
              <li>Guest management and hospitality</li>
              <li>Day-of event coordination and management</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABanner serviceName={service.name} />

      <FAQSection faqs={faqs} title={`${service.name} — Frequently Asked Questions`} />

      <InternalLinks
        title={`${service.shortName} by Location`}
        links={locationLinks}
      />

      <InternalLinks
        title="Other Services by Perfecplan"
        links={relatedServices}
      />
    </>
  )
}
