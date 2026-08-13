/**
 * /wedding-themes/[theme] — Wedding theme SEO pages.
 * 30 themes × generateStaticParams = 30 unique pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { THEMES, getThemeBySlug, getAllThemeSlugs } from '@/lib/constants/themes'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

interface Props {
  params: Promise<{ theme: string }>
}

export async function generateStaticParams() {
  return getAllThemeSlugs().map(theme => ({ theme }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { theme: slug } = await params
  const theme = getThemeBySlug(slug)
  if (!theme) return {}

  const title = `${theme.name} — Theme & Decor Ideas | Perfecplan`
  const description = theme.description + ' Curated by Perfecplan, Delhi NCR\'s premier wedding planners.'

  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/wedding-themes/${slug}` },
    openGraph: { title, description, url: `${SITE_URL}/wedding-themes/${slug}`, type: 'website', images: [OG_IMAGE] },
    keywords: [...theme.keywords, 'wedding theme ideas', 'wedding decor', 'Perfecplan'],
  }
}

export default async function ThemePage({ params }: Props) {
  const { theme: slug } = await params
  const theme = getThemeBySlug(slug)
  if (!theme) notFound()

  const faqs = [
    { question: `How much does a ${theme.name.toLowerCase()} cost?`, answer: `A ${theme.name.toLowerCase()} typically costs between ₹50,000 and ₹5,00,000+ depending on the venue size, guest count, and level of customisation. Contact Perfecplan for a personalised estimate.` },
    { question: `Can Perfecplan create a ${theme.name.toLowerCase()} theme?`, answer: `Absolutely! Perfecplan specialises in custom-themed celebrations. We've curated hundreds of themed events and can bring the ${theme.name.toLowerCase()} vision to life at any venue in Delhi NCR or destination locations.` },
    { question: `What venues work best for a ${theme.name.toLowerCase()}?`, answer: `The ideal venue depends on the theme. For ${theme.name.toLowerCase()}, we typically recommend farmhouses with open lawns, premium banquet halls, or outdoor garden venues. Our team will help you select the perfect venue.` },
    { question: `How far in advance should I book for a ${theme.name.toLowerCase()} event?`, answer: `We recommend booking 3-6 months in advance for themed events. For peak wedding season (Oct-Feb), booking 8-12 months ahead ensures your preferred dates and venues are available.` },
  ]

  const otherThemes = THEMES
    .filter(t => t.slug !== slug)
    .slice(0, 12)
    .map(t => ({ label: t.name, href: `/wedding-themes/${t.slug}` }))

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Wedding Themes', href: '/wedding-themes' },
            { label: theme.name, href: `/wedding-themes/${slug}` },
          ]} />
          <div className="hero-chip">✦ Wedding Theme ✦</div>
          <h1><em>{theme.name}</em> — Theme & Decor Ideas</h1>
          <p>{theme.description}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <h2>About the {theme.name} Theme</h2>
            <p>{theme.longDescription}</p>

            <h3>Colour Palette</h3>
            <p>The signature colours for this theme: <strong>{theme.colors.join(', ')}</strong></p>

            <h3>What&apos;s Included in Our {theme.name} Package</h3>
            <ul>
              <li>Custom theme design consultation</li>
              <li>Themed decor installation — entrance, stage, mandap, table settings</li>
              <li>Floral arrangements matching the colour palette</li>
              <li>Coordinated lighting and ambiance design</li>
              <li>Theme-appropriate entertainment and music</li>
              <li>Photography briefing for theme-consistent coverage</li>
              <li>Themed favours and giveaway coordination</li>
            </ul>

            <h3>Perfect For</h3>
            <ul>
              <li>Grand weddings and receptions</li>
              <li>Sangeet and pre-wedding celebrations</li>
              <li>Milestone birthdays and anniversaries</li>
              <li>Engagement ceremonies and roka events</li>
            </ul>
          </div>
        </div>
      </section>

      <CTABanner serviceName={theme.name} />

      <FAQSection faqs={faqs} title={`${theme.name} — FAQ`} />

      <InternalLinks title="Explore Other Wedding Themes" links={otherThemes} />
    </>
  )
}
