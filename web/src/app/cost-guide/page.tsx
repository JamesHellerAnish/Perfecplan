/**
 * /cost-guide — Cost guides index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { COST_GUIDES } from '@/lib/constants/guides'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Event Cost Guides & Pricing — Delhi NCR 2026 | Perfecplan',
  description: 'How much does a wedding, birthday party, or corporate event cost in Delhi NCR? Detailed pricing guides with real market rates.',
  alternates: { canonical: `${SITE_URL}/cost-guide` },
}

export default function CostGuidesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Pricing Guides ✦</div>
          <h1>Event <em>Cost Guides</em> — Delhi NCR 2026</h1>
          <p>Transparent pricing guides based on real market rates. Know your budget before you plan.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="card-grid">
            {COST_GUIDES.map(guide => (
              <Link key={guide.slug} href={`/cost-guide/${guide.slug}`} className="card">
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <div style={{ marginTop: 12 }}>
                  {guide.priceRanges.map((range, i) => (
                    <div key={i} style={{ fontSize: '0.85rem', marginBottom: 4 }}>
                      <strong style={{ color: 'var(--color-gold)' }}>{range.tier}:</strong> {range.range}
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
