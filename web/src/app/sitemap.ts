/**
 * Auto-generated sitemap.xml — covers all 5,000+ pages.
 */
import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'
import { getAllServiceSlugs, SERVICES } from '@/lib/constants/services'
import { getAllLocationSlugs, ALL_LOCATIONS } from '@/lib/constants/locations'
import { getAllThemeSlugs } from '@/lib/constants/themes'
import { getAllGuideSlugs, getAllCostGuideSlugs } from '@/lib/constants/guides'
import { getAllVenueSlugs } from '@/lib/constants/venues'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL

  // 1. Static pages (~10)
  const staticRoutes = [
    '', '/services', '/wedding-planner-in', '/wedding-themes',
    '/venues', '/guides', '/cost-guide',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.9,
  }))

  // 2. Service pages (25)
  const serviceRoutes = getAllServiceSlugs().map(slug => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  // 3. Location pages (167)
  const locationRoutes = getAllLocationSlugs().map(slug => ({
    url: `${baseUrl}/wedding-planner-in/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  // 4. Service × Location cross-product (25 × 167 = 4,175) — THE BIG ONE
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

  // 5. Theme pages (30)
  const themeRoutes = getAllThemeSlugs().map(slug => ({
    url: `${baseUrl}/wedding-themes/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // 6. Guide pages (20)
  const guideRoutes = getAllGuideSlugs().map(slug => ({
    url: `${baseUrl}/guides/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  // 7. Cost guide pages (15)
  const costGuideRoutes = getAllCostGuideSlugs().map(slug => ({
    url: `${baseUrl}/cost-guide/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // 8. Venue pages (2)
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
