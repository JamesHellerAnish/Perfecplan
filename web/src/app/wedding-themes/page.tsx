/**
 * /wedding-themes — Themes index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { THEMES } from '@/lib/constants/themes'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Wedding Themes & Decor Ideas 2026 — Perfecplan',
  description: 'Explore 30+ stunning wedding themes and decor ideas — from Royal Rajasthani to Minimalist Modern. Curated by Perfecplan.',
  alternates: { canonical: `${SITE_URL}/wedding-themes` },
}

export default function ThemesIndex() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="hero-chip">✦ Wedding Themes ✦</div>
          <h1>Wedding <em>Themes & Decor</em> Ideas</h1>
          <p>Explore 30+ stunning wedding themes curated by Perfecplan. Find the perfect aesthetic for your celebration.</p>
        </div>
      </section>

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="card-grid">
            {THEMES.map(theme => (
              <Link key={theme.slug} href={`/wedding-themes/${theme.slug}`} className="card">
                <h3>{theme.name}</h3>
                <p>{theme.description}</p>
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {theme.colors.map(color => (
                    <span key={color} style={{ fontSize: '0.8rem', padding: '4px 12px', background: 'var(--color-blush)', borderRadius: 'var(--radius-full)' }}>
                      {color}
                    </span>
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
