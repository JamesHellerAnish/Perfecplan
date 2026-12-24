/**
 * /guides — Planning guides index.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { GUIDES } from '@/lib/constants/guides'
import { PageHero } from '@/components/seo/PageHero'

export const metadata: Metadata = {
  title: 'Wedding & Event Planning Guides — Perfecplan',
  description: 'Expert guides on wedding planning, budgeting, decor ideas, and more. Based on 15+ years of real event planning experience.',
  alternates: { canonical: `${SITE_URL}/guides` },
}

export default function GuidesIndex() {
  return (
    <>
      <PageHero
        photo="events/wed-stage"
        chip="Planning guides"
        title={<>Wedding &amp; Event <em>Guides</em></>}
        lead="Expert guides from 15+ years of real event planning in Delhi NCR."
      />

      <section className="hub-section">
        <div className="container">
          <div className="hub-grid" data-anim="stagger">
            {GUIDES.map(guide => (
              <Link key={guide.slug} href={`/guides/${guide.slug}`} className="hub-card">
                <span className="tag tag--accent">{guide.category}</span>
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <span className="hub-card-go" aria-hidden="true">Read <i className="fas fa-arrow-right" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
