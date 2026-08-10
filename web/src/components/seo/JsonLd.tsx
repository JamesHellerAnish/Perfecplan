/**
 * Reusable JSON-LD structured data components for SEO.
 */
import { SITE_URL, SITE_NAME, PHONE, EMAIL, INSTAGRAM_URL, FOUNDER_NAME } from '@/lib/config'

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function OrganizationJsonLd() {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'EventPlanningBusiness',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.jpeg`,
      description: "Delhi NCR's premier wedding & event management company with 15+ years of heritage expertise.",
      founder: { '@type': 'Person', name: FOUNDER_NAME },
      telephone: PHONE,
      email: EMAIL,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: PHONE,
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
      sameAs: [INSTAGRAM_URL],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Delhi NCR',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 28.6139, longitude: 77.2090 },
        geoRadius: '100000',
      },
      priceRange: '₹₹₹',
    }} />
  )
}

export function LocalBusinessJsonLd({ areaServed }: { areaServed?: string }) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'EventPlanningBusiness',
      name: SITE_NAME,
      url: SITE_URL,
      telephone: PHONE,
      email: EMAIL,
      description: `Premium wedding & event planning services${areaServed ? ` in ${areaServed}` : ' in Delhi NCR'}. 15+ years of experience.`,
      areaServed: areaServed || 'Delhi NCR',
      priceRange: '₹₹₹',
    }} />
  )
}

export function FAQPageJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    }} />
  )
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: item.url,
      })),
    }} />
  )
}

export function ServiceJsonLd({ name, description, areaServed }: { name: string; description: string; areaServed?: string }) {
  return (
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: name,
      provider: {
        '@type': 'EventPlanningBusiness',
        name: SITE_NAME,
        url: SITE_URL,
        telephone: PHONE,
      },
      areaServed: areaServed || 'Delhi NCR, India',
      description,
    }} />
  )
}
