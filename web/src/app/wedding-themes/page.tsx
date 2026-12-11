/**
 * /wedding-themes — Theme index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { THEMES } from '@/lib/constants/themes'
import { PageHero } from '@/components/seo/PageHero'

export const metadata: Metadata = {
  title: 'Wedding Themes & Decor Ideas 2026 — Perfecplan',
  description: 'Explore 30+ stunning wedding themes and decor ideas — from Royal Rajasthani to Minimalist Modern. Curated by Perfecplan.',
  alternates: { canonical: `${SITE_URL}/wedding-themes` },
}

export default function ThemesIndex() {
  return (
    <>
      <PageHero
        chip="Wedding themes"
        title={<>Wedding <em>Themes &amp; Decor</em> Ideas</>}
        lead={`${THEMES.length} wedding themes curated by Perfecplan. Find the aesthetic for your celebration.`}
      />

      <section className="hub-section">
        <div className="container">
          <div className="hub-grid" data-anim="stagger">
            {THEMES.map(theme => (
              <Link key={theme.slug} href={`/wedding-themes/${theme.slug}`} className="hub-card">
                <h2>{theme.name}</h2>
                <p>{theme.description}</p>
                <span className="hub-tags">
                  {theme.colors.map(color => (
                    <span key={color} className="tag">{color}</span>
                  ))}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
