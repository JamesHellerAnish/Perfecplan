/**
 * /cost-guide/[slug] — Cost guide pages with pricing tables.
 * 15 cost guides × generateStaticParams = 15 unique SEO pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { COST_GUIDES, getCostGuideBySlug, getAllCostGuideSlugs } from '@/lib/constants/guides'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllCostGuideSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = getCostGuideBySlug(slug)
  if (!guide) return {}

  return {
    title: `${guide.title} | Perfecplan`,
    description: guide.description,
    alternates: { canonical: `${SITE_URL}/cost-guide/${slug}` },
    openGraph: { title: guide.title, description: guide.description, url: `${SITE_URL}/cost-guide/${slug}`, type: 'article', images: [OG_IMAGE] },
    keywords: [...guide.keywords, 'cost guide', 'pricing guide', 'Perfecplan'],
  }
}

export default async function CostGuidePage({ params }: Props) {
  const { slug } = await params
  const guide = getCostGuideBySlug(slug)
  if (!guide) notFound()

  const faqs = [
    { question: `How much does ${guide.eventType.toLowerCase()} cost in Delhi NCR?`, answer: `${guide.eventType} costs in Delhi NCR vary by scale: ${guide.priceRanges.map(p => `${p.tier}: ${p.range}`).join(', ')}. Contact Perfecplan for a personalised estimate.` },
    { question: `Are these prices fixed or negotiable?`, answer: `All prices are approximate market rates. Perfecplan works with your budget to maximise value. We negotiate with vendors on your behalf to get the best deals possible.` },
    { question: `Does Perfecplan charge separately for planning?`, answer: `Perfecplan's planning and coordination fees are included in our packages. We offer transparent pricing with no hidden charges. Book a free consultation to get a detailed quote.` },
  ]

  const otherGuides = COST_GUIDES
    .filter(g => g.slug !== slug)
    .slice(0, 8)
    .map(g => ({ label: g.title, href: `/cost-guide/${g.slug}` }))

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Cost Guides', href: '/cost-guide' },
            { label: guide.title, href: `/cost-guide/${slug}` },
          ]} />
          <div className="hero-chip">✦ Pricing Guide ✦</div>
          <h1><em>{guide.title}</em></h1>
          <p>{guide.description}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>{guide.eventType} Price Breakdown</h2>
            <table className="price-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Price Range</th>
                  <th>Includes</th>
                </tr>
              </thead>
              <tbody>
                {guide.priceRanges.map((range, i) => (
                  <tr key={i}>
                    <td><strong>{range.tier}</strong></td>
                    <td className="price-range">{range.range}</td>
                    <td>{range.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3>Factors That Affect {guide.eventType} Cost</h3>
            <ul>
              <li><strong>Guest Count</strong> — The biggest cost driver. More guests = larger venue, more food, more seating.</li>
              <li><strong>Venue Type</strong> — Farmhouses in South Delhi cost more than Ghaziabad; 5-star hotels cost more than banquet halls.</li>
              <li><strong>Season</strong> — Peak wedding season (Oct-Feb) commands 20-40% premium over off-season.</li>
              <li><strong>Decor Level</strong> — Standard drapes vs. imported floral installations can differ by 5-10x.</li>
              <li><strong>Entertainment</strong> — Basic DJ (₹15K) vs. celebrity performance (₹5L+).</li>
              <li><strong>Photography</strong> — Basic coverage (₹25K) vs. cinematic with drone (₹2L+).</li>
              <li><strong>Catering</strong> — Veg buffet (₹800/plate) vs. luxury multi-cuisine (₹5000/plate).</li>
            </ul>

            <h3>Get an Exact Quote from Perfecplan</h3>
            <p>These are market-rate estimates. The actual cost depends on your specific requirements. Book a <strong>free 30-minute consultation</strong> with Perfecplan and we&apos;ll create a detailed, customised estimate — no obligation, no hidden charges.</p>
          </div>
        </div>
      </section>

      <CTABanner serviceName={guide.eventType} />

      <FAQSection faqs={faqs} title={`${guide.eventType} Pricing — FAQ`} />

      <InternalLinks title="Other Cost Guides" links={otherGuides} />
    </>
  )
}
