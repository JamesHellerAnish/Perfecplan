/**
 * Venue data for Perfecplan — farmhouses, banquet halls, and partner venues.
 */

export interface VenueConfig {
  slug: string
  name: string
  type: 'farmhouse' | 'banquet' | 'resort' | 'hotel' | 'outdoor'
  location: string
  city: string
  capacity: string
  description: string
  amenities: string[]
  mapUrl?: string
  images: string[]
}

export const VENUES: VenueConfig[] = [
  {
    slug: 'jade-garden',
    name: 'Jade Garden',
    type: 'farmhouse',
    location: 'Delhi NCR',
    city: 'Delhi',
    capacity: '50–500 guests',
    description: 'A stunning luxury farmhouse with a grand pool, manicured gardens, and opulent interiors — perfect for weddings, parties, and celebrations in Delhi NCR.',
    amenities: ['Pool', 'Garden Lawn', 'Lounge', 'Parking', 'DJ Setup', 'AC Interiors', 'Kitchen'],
    mapUrl: 'https://share.google/MWBMm5aTvBN6uk7K6',
    images: ['/assets/farmhouse/photo-1.jpeg', '/assets/farmhouse/photo-2.jpeg', '/assets/farmhouse/photo-3.jpeg', '/assets/farmhouse/photo-4.jpeg'],
  },
  {
    slug: 'crystal-farms',
    name: 'Crystal Farms',
    type: 'farmhouse',
    location: 'Delhi NCR',
    city: 'Delhi',
    capacity: '100–800 guests',
    description: 'A premium farmhouse with a sparkling pool, lavish bar and living areas, and beautifully landscaped lawns — ideal for grand weddings and corporate events.',
    amenities: ['Pool', 'Bar & Lounge', 'Luxury Rooms', 'Garden Lawn', 'Catering Staff', 'AC Interiors', 'Parking'],
    images: [],
  },
]

// Venue type pages — for "farmhouse for wedding in [location]" type queries
export interface VenueTypeConfig {
  slug: string
  name: string
  pluralName: string
  description: string
  keywords: string[]
}

export const VENUE_TYPES: VenueTypeConfig[] = [
  {
    slug: 'farmhouse',
    name: 'Farmhouse',
    pluralName: 'Farmhouses',
    description: 'Luxury farmhouses for weddings, parties, and celebrations',
    keywords: ['farmhouse for wedding', 'farmhouse for party', 'farmhouse booking', 'farmhouse rental'],
  },
  {
    slug: 'banquet-hall',
    name: 'Banquet Hall',
    pluralName: 'Banquet Halls',
    description: 'Premium banquet halls for grand weddings and receptions',
    keywords: ['banquet hall for wedding', 'banquet hall booking', 'marriage hall', 'wedding hall'],
  },
  {
    slug: 'resort',
    name: 'Resort',
    pluralName: 'Resorts',
    description: 'Scenic resorts for destination weddings and celebrations',
    keywords: ['resort for wedding', 'wedding resort', 'destination wedding resort'],
  },
  {
    slug: 'outdoor-lawn',
    name: 'Outdoor Lawn',
    pluralName: 'Outdoor Lawns',
    description: 'Beautiful outdoor lawns and gardens for open-air celebrations',
    keywords: ['outdoor wedding venue', 'lawn for wedding', 'garden wedding venue'],
  },
]

export function getVenueBySlug(slug: string): VenueConfig | undefined {
  return VENUES.find(v => v.slug === slug)
}

export function getAllVenueSlugs(): string[] {
  return VENUES.map(v => v.slug)
}

export function getVenueTypeBySlug(slug: string): VenueTypeConfig | undefined {
  return VENUE_TYPES.find(v => v.slug === slug)
}
