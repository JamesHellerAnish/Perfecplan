/**
 * /guides/[slug] — Informational guide pages.
 * 20 guides × generateStaticParams = 20 unique SEO pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE, FOUNDER_NAME } from '@/lib/config'
import { GUIDES, getGuideBySlug, getAllGuideSlugs } from '@/lib/constants/guides'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { PageHero } from '@/components/seo/PageHero'
import { RelatedLinks } from '@/components/seo/RelatedLinks'
import { nextAfter } from '@/lib/related'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllGuideSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) return {}

  return {
    title: `${guide.title} | Perfecplan`,
    description: guide.description,
    alternates: { canonical: `${SITE_URL}/guides/${slug}` },
    openGraph: { title: guide.title, description: guide.description, url: `${SITE_URL}/guides/${slug}`, type: 'article', images: [OG_IMAGE] },
    keywords: [...guide.keywords, 'Perfecplan', 'event planning guide'],
  }
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) notFound()

  const otherGuides = nextAfter(GUIDES, GUIDES.indexOf(guide), 6)
    .map(g => ({ label: g.title, href: `/guides/${g.slug}` }))
  const category = guide.category.charAt(0).toUpperCase() + guide.category.slice(1)

  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs items={[
            { label: 'Guides', href: '/guides' },
            { label: guide.title, href: `/guides/${slug}` },
          ]} />
        }
        chip={`${category} guide`}
        title={<em>{guide.title}</em>}
        lead={guide.description}
      />

      <section className="content-section">
        <div className="container">
          <article className="content-body" data-anim="up">
            <p className="lede">{guide.content}</p>
          </article>
          <aside className="author-card" data-anim="up">
            <img src="/img/own/founder-700.webp" alt="" width="64" height="64" loading="lazy" />
            <div>
              <strong>{FOUNDER_NAME}</strong>
              <span>Founder, Perfecplan · 15+ years and 500+ events in Delhi NCR</span>
            </div>
          </aside>
        </div>
      </section>

      <CTABanner />

      <RelatedLinks
        groups={[{ title: 'More guides & tips', links: otherGuides, more: { label: 'All guides', href: '/guides' } }]}
      />
    </>
  )
}
