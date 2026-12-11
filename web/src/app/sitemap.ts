/**
 * Auto-generated sitemap.xml.
 *
 * Counts below are derived from the constants files at build time, never
 * hardcoded — the `[Sitemap] Generated N URLs` log line is the source of truth.
 * As of this writing: 197 locations × 25 services = 4,925 cross-product URLs,
 * ~5,157 total.
 */
import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'
import { getAllServiceSlugs, SERVICES } from '@/lib/constants/services'
import { getAllLocationSlugs, ALL_LOCATIONS } from '@/lib/constants/locations'
import { getAllThemeSlugs } from '@/lib/constants/themes'
import { getAllGuideSlugs, getAllCostGuideSlugs } from '@/lib/constants/guides'
import { getAllVenueSlugs } from '@/lib/constants/venues'

// Metadata routes are route handlers under the hood; with output: 'export'
// Next requires them to opt into static generation explicitly.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  // 1. Static index pages
  const staticRoutes = [
    '', '/services', '/wedding-planner-in', '/wedding-themes',
    '/venues', '/guides', '/cost-guide',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.9,
  }))

  // 2. Service pages — one per SERVICES entry
  const serviceRoutes = getAllServiceSlugs().map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  // 3. Location pages — one per ALL_LOCATIONS entry
  const locationRoutes = getAllLocationSlugs().map(slug => ({
    url: `${baseUrl}/wedding-planner-in/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // 4. Service × Location cross-product (SERVICES × ALL_LOCATIONS) — THE BIG ONE
  const crossProductRoutes: MetadataRoute.Sitemap = []
  for (const service of SERVICES) {
    for (const loc of ALL_LOCATIONS) {
      crossProductRoutes.push({
        url: `${baseUrl}/services/${service.slug}/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })
    }
  }

  // 5. Theme pages — one per THEMES entry
  const themeRoutes = getAllThemeSlugs().map(slug => ({
    url: `${baseUrl}/wedding-themes/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // 6. Guide pages — one per GUIDES entry
  const guideRoutes = getAllGuideSlugs().map(slug => ({
    url: `${baseUrl}/guides/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  // 7. Cost guide pages — one per cost-guide entry
  const costGuideRoutes = getAllCostGuideSlugs().map(slug => ({
    url: `${baseUrl}/cost-guide/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // 8. Venue pages — one per VENUES entry
  const venueRoutes = getAllVenueSlugs().map(slug => ({
    url: `${baseUrl}/venues/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const allRoutes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...crossProductRoutes,
    ...themeRoutes,
    ...guideRoutes,
    ...costGuideRoutes,
    ...venueRoutes,
  ]

  console.log(`[Sitemap] Generated ${allRoutes.length} URLs`)

  return allRoutes
}
