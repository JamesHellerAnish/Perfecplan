/**
 * /cost-guide — Cost guide index.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { COST_GUIDES } from '@/lib/constants/guides'
import { PageHero } from '@/components/seo/PageHero'

export const metadata: Metadata = {
  title: 'Event Cost Guides & Pricing — Delhi NCR 2026 | Perfecplan',
  description: 'How much does a wedding, birthday party, or corporate event cost in Delhi NCR? Detailed pricing guides with real market rates.',
  alternates: { canonical: `${SITE_URL}/cost-guide` },
}

export default function CostGuideIndex() {
  return (
    <>
      <PageHero
        photo="events/gala-hall"
        chip="Pricing guides"
        title={<>Event <em>Cost Guides</em> — Delhi NCR 2026</>}
        lead="Transparent pricing from real market rates. Know your budget before you plan."
      />

      <section className="hub-section">
        <div className="container">
          <div className="hub-grid" data-anim="stagger">
            {COST_GUIDES.map(guide => (
              <Link key={guide.slug} href={`/cost-guide/${guide.slug}`} className="hub-card">
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <dl className="hub-prices">
                  {guide.priceRanges.map(p => (
                    <div key={p.tier}>
                      <dt>{p.tier}</dt>
                      <dd>{p.range}</dd>
                    </div>
                  ))}
                </dl>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
