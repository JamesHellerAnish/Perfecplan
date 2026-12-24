/**
 * /wedding-planner-in — Location index page.
 */
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/config'
import { ALL_LOCATIONS } from '@/lib/constants/locations'
import { PageHero } from '@/components/seo/PageHero'
import { LocationDirectory } from '@/components/seo/LocationDirectory'

export const metadata: Metadata = {
  title: 'Wedding Planner in Delhi NCR & All India — Perfecplan',
  description: 'Find Perfecplan\'s wedding and event planning services in your area. We serve 200+ locations across Delhi NCR and destination cities.',
  alternates: { canonical: `${SITE_URL}/wedding-planner-in` },
}

export default function LocationsIndex() {
  return (
    <>
      <PageHero
        photo="venues/lutyens"
        chip="Our locations"
        title={<>Wedding Planner in <em>Your City</em></>}
        lead={`Serving ${ALL_LOCATIONS.length} areas across Delhi NCR and India's favourite destination-wedding cities.`}
      />

      <LocationDirectory
        title={<>Find your <em>area</em></>}
        href={loc => `/wedding-planner-in/${loc.slug}`}
      />
    </>
  )
}
