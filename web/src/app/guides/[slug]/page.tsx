/**
 * /guides/[slug] — Informational guide pages.
 * 20 guides × generateStaticParams = 20 unique SEO pages.
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import { GUIDES, getGuideBySlug, getAllGuideSlugs } from '@/lib/constants/guides'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'
import { CTABanner } from '@/components/seo/CTABanner'
import { InternalLinks } from '@/components/seo/InternalLinks'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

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

  const otherGuides = GUIDES
    .filter(g => g.slug !== slug)
    .slice(0, 8)
    .map(g => ({ label: g.title, href: `/guides/${g.slug}` }))

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Guides', href: '/guides' },
            { label: guide.title, href: `/guides/${slug}` },
          ]} />
          <div className="hero-chip">✦ {guide.category.charAt(0).toUpperCase() + guide.category.slice(1)} Guide ✦</div>
          <h1><em>{guide.title}</em></h1>
          <p>{guide.description}</p>
        </div>
      </section>

      <section className="content-section">
        <div className="container">
          <div className="content-body">
            <p>{guide.content}</p>

            <h2>Why Trust Perfecplan&apos;s Advice?</h2>
            <p>With 15+ years of hands-on event planning experience in Delhi NCR, Perfecplan has curated 500+ events. Our guides are based on real experience, not just theory. Founded by Pragati Sharma, a 2nd-generation event curator, we bring deep expertise to every piece of advice we share.</p>

            <h3>Need Help Planning Your Event?</h3>
            <p>Our guides are a starting point — but nothing beats a personal consultation. Book a free 30-minute call with our expert team to discuss your specific requirements, budget, and vision. We&apos;ll create a customised plan just for you.</p>
          </div>
        </div>
      </section>

      <CTABanner />

      <InternalLinks title="More Guides & Tips" links={otherGuides} />
    </>
  )
}
