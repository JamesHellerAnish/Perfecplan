/**
 * /services/[slug] — Individual service landing pages.
 * 25 services × generateStaticParams = 25 unique SEO pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { SERVICES, getServiceBySlug, getAllServiceSlugs, getServiceFAQs } from '@/lib/constants/services'
import { ALL_LOCATIONS } from '@/lib/constants/locations'
import { nextAfter } from '@/lib/related'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { FAQSection } from '@/components/seo/FAQSection'
import { CTABanner } from '@/components/seo/CTABanner'
import { servicePhoto } from '@/lib/constants/venuePhotos'
import { PageHero } from '@/components/seo/PageHero'
import { Highlights } from '@/components/seo/Highlights'
import { LocationDirectory } from '@/components/seo/LocationDirectory'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { ServiceJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd'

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

  // Related services — the next ones in the list
  const relatedServices = nextAfter(SERVICES, SERVICES.indexOf(service), 8)
    .map(s => ({ label: s.name, href: `/services/${s.slug}` }))

  return (
    <>
      <ServiceJsonLd name={service.name} description={service.description} />
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        photo={servicePhoto(slug)}
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Services', href: '/services' },
            { label: service.name, href: `/services/${slug}` },
          ]} />
        }
        chip={service.name}
        title={<>{service.name} in Delhi NCR — <em>Crafted to Perfection</em></>}
        lead={service.description}
        stats={[
          { label: 'Years experience', value: '15', suffix: '+' },
          { label: 'Events curated', value: '500', suffix: '+' },
          { label: 'Areas served', value: String(ALL_LOCATIONS.length) },
        ]}
      />

      <section className="content-section">
        <div className="container">
          <div className="content-body" data-anim="up">
            <h2>About Our {service.name} Services</h2>
            <p>{service.longDescription}</p>
          </div>
          <Highlights title="What's included" items={INCLUDED} />
        </div>
      </section>

      <CTABanner serviceName={service.name} />

      <LocationDirectory
        title={<>{service.shortName} <em>near you</em></>}
        intro={`We plan ${service.name.toLowerCase()} across ${ALL_LOCATIONS.length} areas. Pick yours for local venues, pricing and FAQs.`}
        href={loc => `/services/${slug}/${loc.slug}`}
      />

      <FAQSection faqs={faqs} title={`${service.name} — FAQ`} />

      <RelatedLinks
        groups={[
          {
            title: 'Other services',
            links: relatedServices,
            more: { label: 'All services', href: '/services' },
          },
        ]}
      />
    </>
  )
}

const INCLUDED = [
  { icon: 'fas fa-comments', title: 'Free consultation', text: '30 minutes to shape your vision.' },
  { icon: 'fas fa-building', title: 'Venue booking', text: 'Farmhouses, banquets and lawns across NCR.' },
  { icon: 'fas fa-spa', title: 'Custom decor', text: 'Designed and installed by our team.' },
  { icon: 'fas fa-utensils', title: 'Catering', text: 'Veg, non-veg and multi-cuisine menus.' },
  { icon: 'fas fa-camera-retro', title: 'Photo & video', text: 'Vetted photographers and cinematographers.' },
  { icon: 'fas fa-user-check', title: 'Day-of coordination', text: 'Guest management and a team on the ground.' },
]
