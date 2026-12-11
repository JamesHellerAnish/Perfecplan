/**
 * /wedding-themes/[theme] — Wedding theme SEO pages.
 * 30 themes × generateStaticParams = 30 unique pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { THEMES, THEME_IMAGES, getThemeBySlug, getAllThemeSlugs } from '@/lib/constants/themes'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { PageHero } from '@/components/seo/PageHero'
import { MoodStrip, SwatchGrid, ThemeImage } from '@/components/seo/ThemePalette'
import { Highlights } from '@/components/seo/Highlights'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { nextAfter } from '@/lib/related'
import { FAQSection } from '@/components/seo/FAQSection'
import { FAQPageJsonLd } from '@/components/seo/JsonLd'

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

  const otherThemes = nextAfter(THEMES, THEMES.indexOf(theme), 8)
    .map(t => ({ label: t.name.replace(/ Wedding$/, ''), href: `/wedding-themes/${t.slug}` }))

  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <PageHero
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Wedding Themes', href: '/wedding-themes' },
            { label: theme.name, href: `/wedding-themes/${slug}` },
          ]} />
        }
        chip="Wedding theme"
        title={<><em>{theme.name}</em> — Theme &amp; Decor Ideas</>}
        lead={theme.description}
      >
        <MoodStrip colors={theme.colors} className="mood-strip--hero" />
      </PageHero>

      <section className="content-section">
        <div className="container">
          {THEME_IMAGES.has(theme.slug) && (
            <figure className="theme-figure" data-anim="up">
              <ThemeImage slug={theme.slug} name={theme.name} sizes="(min-width: 900px) 860px, 100vw" eager />
              <figcaption>Concept visual for the {theme.name.toLowerCase()} theme (AI-generated). Your decor is designed to your brief.</figcaption>
            </figure>
          )}
          <div className="content-body" data-anim="up">
            <h2>About the {theme.name} Theme</h2>
            <p>{theme.longDescription}</p>
            <h3>Colour palette</h3>
            <SwatchGrid colors={theme.colors} />
          </div>

          <Highlights title={<>What&apos;s in our {theme.name.toLowerCase()} package</>} items={THEME_PACKAGE} />

          <p className="perfect-for" data-anim="up">
            <strong>Perfect for:</strong> weddings &amp; receptions · sangeet &amp; pre-wedding · milestone birthdays &amp;
            anniversaries · engagements &amp; roka
          </p>
        </div>
      </section>

      <CTABanner serviceName={theme.name} />

      <FAQSection faqs={faqs} title={`${theme.name} — FAQ`} />

      <RelatedLinks
        groups={[{ title: 'More wedding themes', links: otherThemes, more: { label: 'All themes', href: '/wedding-themes' } }]}
      />
    </>
  )
}

const THEME_PACKAGE = [
  { icon: 'fas fa-pencil-ruler', title: 'Theme design', text: 'A custom concept built around you.' },
  { icon: 'fas fa-archway', title: 'Themed decor', text: 'Entrance, stage, mandap and tables.' },
  { icon: 'fas fa-spa', title: 'Matching florals', text: 'Arrangements in the theme palette.' },
  { icon: 'fas fa-lightbulb', title: 'Lighting & ambience', text: 'Coordinated with the decor.' },
  { icon: 'fas fa-music', title: 'Entertainment', text: 'Music and acts that fit the theme.' },
  { icon: 'fas fa-gift', title: 'Favours', text: 'Themed giveaways, coordinated.' },
]
