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
import { PageHero } from '@/components/seo/PageHero'
import { Highlights } from '@/components/seo/Highlights'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { nextAfter } from '@/lib/related'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'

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

  const otherGuides = nextAfter(COST_GUIDES, COST_GUIDES.indexOf(guide), 6)
    .map(g => ({ label: g.eventType, href: `/cost-guide/${g.slug}` }))
  const typeLower = guide.eventType.toLowerCase()

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Cost Guides', href: '/cost-guide' },
            { label: guide.title, href: `/cost-guide/${slug}` },
          ]} />
        }
        chip="Pricing guide"
        title={<em>{guide.title}</em>}
        lead={guide.description}
      />

      <section className="content-section">
        <div className="container">
          <div className="content-body" data-anim="up">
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
                    <td data-label="Tier"><strong>{range.tier}</strong></td>
                    <td data-label="Price" className="price-range">{range.range}</td>
                    <td data-label="Includes">{range.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="table-note">Market-rate estimates. Book a free consultation for an exact, no-obligation quote.</p>
          </div>

          <Highlights title={<>What moves the {typeLower} budget</>} items={COST_FACTORS} />
        </div>
      </section>

      <CTABanner serviceName={guide.eventType} />

      <FAQSection faqs={faqs} title={`${guide.eventType} Pricing — FAQ`} />

      <RelatedLinks
        groups={[{ title: 'Other cost guides', links: otherGuides, more: { label: 'All cost guides', href: '/cost-guide' } }]}
      />
    </>
  )
}

const COST_FACTORS = [
  { icon: 'fas fa-users', title: 'Guest count', text: 'The biggest driver — venue, food and seating scale with it.' },
  { icon: 'fas fa-building', title: 'Venue type', text: 'South Delhi farmhouses and 5-star hotels cost the most.' },
  { icon: 'fas fa-calendar-alt', title: 'Season', text: 'Oct–Feb carries a 20–40% premium.' },
  { icon: 'fas fa-spa', title: 'Decor level', text: 'Drapes vs imported florals can differ 5–10×.' },
  { icon: 'fas fa-music', title: 'Entertainment', text: 'Basic DJ ₹15K vs celebrity acts ₹5L+.' },
  { icon: 'fas fa-camera-retro', title: 'Photography', text: 'Basic ₹25K vs cinematic with drone ₹2L+.' },
  { icon: 'fas fa-utensils', title: 'Catering', text: 'Veg buffet ₹800/plate vs luxury ₹5,000/plate.' },
]
