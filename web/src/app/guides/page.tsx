/**
 * /guides — Guides index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { GUIDES } from '@/lib/constants/guides'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Wedding & Event Planning Guides — Perfecplan',
  description: 'Expert guides on wedding planning, budgeting, decor ideas, and more. Based on 15+ years of real event planning experience.',
  alternates: { canonical: `${SITE_URL}/guides` },
}

export default function GuidesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Planning Guides ✦</div>
          <h1>Wedding & Event <em>Guides</em></h1>
          <p>Expert guides based on 15+ years of real event planning experience in Delhi NCR.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="card-grid">
            {GUIDES.map(guide => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card">
                <span style={{ fontSize: '0.75rem', padding: '4px 12px', background: 'var(--color-blush)', borderRadius: 'var(--radius-full)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                  {guide.category}
                </span>
                <h3 style={{ marginTop: 12 }}>{guide.title}</h3>
                <p>{guide.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
