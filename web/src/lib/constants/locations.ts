/**
 * 200+ Locations for Perfecplan — Delhi NCR localities + destination wedding cities.
 * Each location generates a landing page and is cross-multiplied with 25 services = 5,000+ pages.
 */

export interface LocationConfig {
  slug: string
  name: string
  city: string
  state: string
  region: 'Delhi NCR' | 'Destination' | 'Rajasthan' | 'Uttarakhand' | 'Goa' | 'Punjab' | 'Maharashtra' | 'Karnataka' | 'Kerala' | 'Himachal Pradesh' | 'Uttar Pradesh'
  isDestination?: boolean
}

function toSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

function loc(name: string, city: string, state: string, region: LocationConfig['region'] = 'Delhi NCR'): LocationConfig {
  return { slug: toSlug(name), name, city, state, region }
}

function dest(name: string, state: string, region: LocationConfig['region']): LocationConfig {
  return { slug: toSlug(name), name, city: name, state, region, isDestination: true }
}

// ─── DELHI LOCALITIES ──────────────────────────────────────────────
const DELHI: LocationConfig[] = [
  loc('South Delhi', 'Delhi', 'Delhi'),
  loc('North Delhi', 'Delhi', 'Delhi'),
  loc('West Delhi', 'Delhi', 'Delhi'),
  loc('East Delhi', 'Delhi', 'Delhi'),
  loc('Central Delhi', 'Delhi', 'Delhi'),
  loc('Dwarka', 'Delhi', 'Delhi'),
  loc('Rohini', 'Delhi', 'Delhi'),
  loc('Pitampura', 'Delhi', 'Delhi'),
  loc('Janakpuri', 'Delhi', 'Delhi'),
  loc('Punjabi Bagh', 'Delhi', 'Delhi'),
  loc('Rajouri Garden', 'Delhi', 'Delhi'),
  loc('Karol Bagh', 'Delhi', 'Delhi'),
  loc('Connaught Place', 'Delhi', 'Delhi'),
  loc('Greater Kailash', 'Delhi', 'Delhi'),
  loc('Lajpat Nagar', 'Delhi', 'Delhi'),
  loc('Saket', 'Delhi', 'Delhi'),
  loc('Hauz Khas', 'Delhi', 'Delhi'),
  loc('Defence Colony', 'Delhi', 'Delhi'),
  loc('Vasant Kunj', 'Delhi', 'Delhi'),
  loc('Vasant Vihar', 'Delhi', 'Delhi'),
  loc('Green Park', 'Delhi', 'Delhi'),
  loc('Safdarjung', 'Delhi', 'Delhi'),
  loc('Chanakyapuri', 'Delhi', 'Delhi'),
  loc('Nehru Place', 'Delhi', 'Delhi'),
  loc('Chattarpur', 'Delhi', 'Delhi'),
  loc('Mehrauli', 'Delhi', 'Delhi'),
  loc('Sarojini Nagar', 'Delhi', 'Delhi'),
  loc('Laxmi Nagar', 'Delhi', 'Delhi'),
  loc('Preet Vihar', 'Delhi', 'Delhi'),
  loc('Mayur Vihar', 'Delhi', 'Delhi'),
  loc('IP Extension', 'Delhi', 'Delhi'),
  loc('Patparganj', 'Delhi', 'Delhi'),
  loc('Karkardooma', 'Delhi', 'Delhi'),
  loc('Shahdara', 'Delhi', 'Delhi'),
  loc('Model Town', 'Delhi', 'Delhi'),
  loc('Ashok Vihar', 'Delhi', 'Delhi'),
  loc('Shalimar Bagh', 'Delhi', 'Delhi'),
  loc('Paschim Vihar', 'Delhi', 'Delhi'),
  loc('Vikaspuri', 'Delhi', 'Delhi'),
  loc('Tilak Nagar', 'Delhi', 'Delhi'),
  loc('Uttam Nagar', 'Delhi', 'Delhi'),
  loc('Naraina', 'Delhi', 'Delhi'),
  loc('Patel Nagar', 'Delhi', 'Delhi'),
  loc('Rajendra Nagar', 'Delhi', 'Delhi'),
  loc('Kirti Nagar', 'Delhi', 'Delhi'),
  loc('Moti Nagar', 'Delhi', 'Delhi'),
  loc('Tagore Garden', 'Delhi', 'Delhi'),
  loc('Hari Nagar', 'Delhi', 'Delhi'),
  loc('Mundka', 'Delhi', 'Delhi'),
  loc('Najafgarh', 'Delhi', 'Delhi'),
  loc('Mahipalpur', 'Delhi', 'Delhi'),
  loc('Aerocity', 'Delhi', 'Delhi'),
  loc('Okhla', 'Delhi', 'Delhi'),
  loc('Kalkaji', 'Delhi', 'Delhi'),
  loc('Govindpuri', 'Delhi', 'Delhi'),
  loc('Sangam Vihar', 'Delhi', 'Delhi'),
  loc('Badarpur', 'Delhi', 'Delhi'),
  loc('Tughlaqabad', 'Delhi', 'Delhi'),
  loc('New Friends Colony', 'Delhi', 'Delhi'),
  loc('Jangpura', 'Delhi', 'Delhi'),
  loc('Lodhi Colony', 'Delhi', 'Delhi'),
  loc('Golf Links', 'Delhi', 'Delhi'),
  loc('Sundar Nagar', 'Delhi', 'Delhi'),
  loc('Nizamuddin', 'Delhi', 'Delhi'),
  loc('Civil Lines', 'Delhi', 'Delhi'),
  loc('Old Delhi', 'Delhi', 'Delhi'),
  loc('Chandni Chowk', 'Delhi', 'Delhi'),
  loc('Daryaganj', 'Delhi', 'Delhi'),
  loc('Sarita Vihar', 'Delhi', 'Delhi'),
  loc('Jasola', 'Delhi', 'Delhi'),
  loc('Malviya Nagar', 'Delhi', 'Delhi'),
  loc('Panchsheel Park', 'Delhi', 'Delhi'),
  loc('Chhatarpur Extension', 'Delhi', 'Delhi'),
  loc('Fateh Nagar', 'Delhi', 'Delhi'),
  loc('Moti Bagh', 'Delhi', 'Delhi'),
  loc('RK Puram', 'Delhi', 'Delhi'),
  loc('Munirka', 'Delhi', 'Delhi'),
  loc('Lado Sarai', 'Delhi', 'Delhi'),
  loc('Ghitorni', 'Delhi', 'Delhi'),
  loc('Sultanpur', 'Delhi', 'Delhi'),
  loc('Chhattarpur Mandir', 'Delhi', 'Delhi'),
  loc('Qutub Institutional Area', 'Delhi', 'Delhi'),
  loc('Anand Niketan', 'Delhi', 'Delhi'),
  loc('Shanti Niketan', 'Delhi', 'Delhi'),
  loc('Andrews Ganj', 'Delhi', 'Delhi'),
  loc('Amar Colony', 'Delhi', 'Delhi'),
  loc('East of Kailash', 'Delhi', 'Delhi'),
  loc('Alaknanda', 'Delhi', 'Delhi'),
  loc('Chittaranjan Park', 'Delhi', 'Delhi'),
  loc('Sukhdev Vihar', 'Delhi', 'Delhi'),
  loc('Nehru Nagar', 'Delhi', 'Delhi'),
  loc('Lodi Estate', 'Delhi', 'Delhi'),
  loc('Khan Market', 'Delhi', 'Delhi'),
  loc('Jor Bagh', 'Delhi', 'Delhi'),
  loc('Sunder Nursery', 'Delhi', 'Delhi'),
  loc('Gautam Nagar', 'Delhi', 'Delhi'),
  loc('Yusuf Sarai', 'Delhi', 'Delhi'),
  loc('Bhikaji Cama Place', 'Delhi', 'Delhi'),
  loc('Netaji Nagar', 'Delhi', 'Delhi'),
]


// ─── NOIDA & GREATER NOIDA ──────────────────────────────────────────
const NOIDA: LocationConfig[] = [
  loc('Noida', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 18', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 62', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 63', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 44', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 50', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 76', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 104', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 137', 'Noida', 'Uttar Pradesh'),
  loc('Noida Sector 150', 'Noida', 'Uttar Pradesh'),
  loc('Noida Expressway', 'Noida', 'Uttar Pradesh'),
  loc('Greater Noida', 'Greater Noida', 'Uttar Pradesh'),
  loc('Greater Noida West', 'Greater Noida', 'Uttar Pradesh'),
  loc('Pari Chowk', 'Greater Noida', 'Uttar Pradesh'),
  loc('Knowledge Park', 'Greater Noida', 'Uttar Pradesh'),
  loc('Jaypee Greens', 'Greater Noida', 'Uttar Pradesh'),
]

// ─── GURGAON ──────────────────────────────────────────────────────
const GURGAON: LocationConfig[] = [
  loc('Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Golf Course Road', 'Gurgaon', 'Haryana'),
  loc('MG Road Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Sohna Road', 'Gurgaon', 'Haryana'),
  loc('DLF Phase 1', 'Gurgaon', 'Haryana'),
  loc('DLF Phase 2', 'Gurgaon', 'Haryana'),
  loc('DLF Phase 3', 'Gurgaon', 'Haryana'),
  loc('DLF Phase 4', 'Gurgaon', 'Haryana'),
  loc('DLF Phase 5', 'Gurgaon', 'Haryana'),
  loc('Sector 14 Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Sector 29 Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Sector 56 Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Manesar', 'Gurgaon', 'Haryana'),
  loc('Palam Vihar', 'Gurgaon', 'Haryana'),
  loc('South City Gurgaon', 'Gurgaon', 'Haryana'),
  loc('Nirvana Country', 'Gurgaon', 'Haryana'),
  loc('Golf Course Extension', 'Gurgaon', 'Haryana'),
  loc('New Gurgaon', 'Gurgaon', 'Haryana'),
]

// ─── OTHER NCR ──────────────────────────────────────────────────────
const OTHER_NCR: LocationConfig[] = [
  loc('Faridabad', 'Faridabad', 'Haryana'),
  loc('Ballabgarh', 'Faridabad', 'Haryana'),
  loc('Surajkund', 'Faridabad', 'Haryana'),
  loc('Sector 15 Faridabad', 'Faridabad', 'Haryana'),
  loc('Sector 21 Faridabad', 'Faridabad', 'Haryana'),
  loc('NIT Faridabad', 'Faridabad', 'Haryana'),
  loc('Ghaziabad', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Indirapuram', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Vaishali', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Kaushambi', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Raj Nagar Extension', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Crossing Republik', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Loni', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Sahibabad', 'Ghaziabad', 'Uttar Pradesh'),
  loc('Sonipat', 'Sonipat', 'Haryana'),
  loc('Panipat', 'Panipat', 'Haryana'),
  loc('Karnal', 'Karnal', 'Haryana'),
  loc('Rewari', 'Rewari', 'Haryana'),
  loc('Bahadurgarh', 'Bahadurgarh', 'Haryana'),
  loc('Meerut', 'Meerut', 'Uttar Pradesh'),
  loc('Bulandshahr', 'Bulandshahr', 'Uttar Pradesh'),
  loc('Mathura', 'Mathura', 'Uttar Pradesh'),
  loc('Agra', 'Agra', 'Uttar Pradesh'),
  loc('Vrindavan', 'Mathura', 'Uttar Pradesh'),
]

// ─── DESTINATION WEDDING CITIES ──────────────────────────────────
const DESTINATIONS: LocationConfig[] = [
  dest('Jaipur', 'Rajasthan', 'Rajasthan'),
  dest('Udaipur', 'Rajasthan', 'Rajasthan'),
  dest('Jodhpur', 'Rajasthan', 'Rajasthan'),
  dest('Jaisalmer', 'Rajasthan', 'Rajasthan'),
  dest('Pushkar', 'Rajasthan', 'Rajasthan'),
  dest('Mount Abu', 'Rajasthan', 'Rajasthan'),
  dest('Neemrana', 'Rajasthan', 'Rajasthan'),
  dest('Ranthambore', 'Rajasthan', 'Rajasthan'),
  dest('Bikaner', 'Rajasthan', 'Rajasthan'),
  dest('Alwar', 'Rajasthan', 'Rajasthan'),
  dest('Goa', 'Goa', 'Goa'),
  dest('North Goa', 'Goa', 'Goa'),
  dest('South Goa', 'Goa', 'Goa'),
  dest('Rishikesh', 'Uttarakhand', 'Uttarakhand'),
  dest('Mussoorie', 'Uttarakhand', 'Uttarakhand'),
  dest('Dehradun', 'Uttarakhand', 'Uttarakhand'),
  dest('Nainital', 'Uttarakhand', 'Uttarakhand'),
  dest('Jim Corbett', 'Uttarakhand', 'Uttarakhand'),
  dest('Haridwar', 'Uttarakhand', 'Uttarakhand'),
  dest('Shimla', 'Himachal Pradesh', 'Himachal Pradesh'),
  dest('Manali', 'Himachal Pradesh', 'Himachal Pradesh'),
  dest('Dharamshala', 'Himachal Pradesh', 'Himachal Pradesh'),
  dest('Kasauli', 'Himachal Pradesh', 'Himachal Pradesh'),
  dest('Chandigarh', 'Punjab', 'Punjab'),
  dest('Amritsar', 'Punjab', 'Punjab'),
  dest('Ludhiana', 'Punjab', 'Punjab'),
  dest('Patiala', 'Punjab', 'Punjab'),
  dest('Mumbai', 'Maharashtra', 'Maharashtra'),
  dest('Pune', 'Maharashtra', 'Maharashtra'),
  dest('Lonavala', 'Maharashtra', 'Maharashtra'),
  dest('Mahabaleshwar', 'Maharashtra', 'Maharashtra'),
  dest('Bangalore', 'Karnataka', 'Karnataka'),
  dest('Mysore', 'Karnataka', 'Karnataka'),
  dest('Coorg', 'Karnataka', 'Karnataka'),
  dest('Kerala', 'Kerala', 'Kerala'),
  dest('Kochi', 'Kerala', 'Kerala'),
  dest('Munnar', 'Kerala', 'Kerala'),
  dest('Alleppey', 'Kerala', 'Kerala'),
  dest('Lucknow', 'Uttar Pradesh', 'Uttar Pradesh'),
  dest('Varanasi', 'Uttar Pradesh', 'Uttar Pradesh'),
]

// ─── ALL LOCATIONS ──────────────────────────────────────────────────
export const ALL_LOCATIONS: LocationConfig[] = [
  ...DELHI,
  ...NOIDA,
  ...GURGAON,
  ...OTHER_NCR,
  ...DESTINATIONS,
]

// ─── HELPERS ──────────────────────────────────────────────────────
export function getLocationBySlug(slug: string): LocationConfig | undefined {
  return ALL_LOCATIONS.find(l => l.slug === slug)
}

export function getAllLocationSlugs(): string[] {
  return ALL_LOCATIONS.map(l => l.slug)
}

export function getNCRLocations(): LocationConfig[] {
  return ALL_LOCATIONS.filter(l => !l.isDestination)
}

export function getDestinationLocations(): LocationConfig[] {
  return ALL_LOCATIONS.filter(l => l.isDestination)
}

/** Full location name with city for SEO titles: "Dwarka, Delhi" */
export function getLocationFullName(loc: LocationConfig): string {
  if (loc.isDestination) return `${loc.name}, ${loc.state}`
  if (loc.name.toLowerCase().includes(loc.city.toLowerCase())) return loc.name
  return `${loc.name}, ${loc.city}`
}

/** Generate keyword variants for a location */
export function getLocationKeywords(loc: LocationConfig, service?: string): string[] {
  const svc = service || 'wedding planner'
  const base = [
    `${svc} in ${loc.name}`,
    `${svc} ${loc.name}`,
    `best ${svc} in ${loc.name}`,
    `${svc} in ${loc.name} ${loc.city}`,
    `event planner ${loc.name}`,
    `event management ${loc.name}`,
    `party planner ${loc.name}`,
  ]
  if (loc.region === 'Delhi NCR') {
    base.push(`${svc} in ${loc.name} Delhi NCR`)
  }
  if (loc.isDestination) {
    base.push(`destination wedding ${loc.name}`)
    base.push(`destination wedding planner ${loc.name}`)
  }
  return base
}

/** Generate location-specific FAQs */
export function getLocationFAQs(loc: LocationConfig): { question: string; answer: string }[] {
  const fullName = getLocationFullName(loc)
  return [
    {
      question: `How much does a wedding cost in ${fullName}?`,
      answer: `Wedding costs in ${fullName} vary widely based on guest count, venue type, and services. An intimate 100-guest wedding starts from ₹3-5 lakhs, a grand 300-500 guest wedding ranges ₹10-25 lakhs, and royal 1000+ guest celebrations can go ₹50 lakhs and above. Contact Perfecplan for a free personalised estimate.`,
    },
    {
      question: `Is Perfecplan available in ${fullName}?`,
      answer: `Yes! Perfecplan serves ${fullName} and surrounding areas with 15+ years of event planning experience. We have a strong network of trusted vendors, venues, and partners in ${loc.region === 'Delhi NCR' ? 'Delhi NCR' : loc.state}.`,
    },
    {
      question: `What events does Perfecplan plan in ${fullName}?`,
      answer: `We plan all types of events in ${fullName} — weddings, engagement ceremonies, birthday parties, anniversary celebrations, corporate events, festival parties, pool parties, and more. From intimate 50-guest gatherings to grand 2000+ guest celebrations.`,
    },
    {
      question: `How do I book Perfecplan for my event in ${fullName}?`,
      answer: `Booking is easy! Call us at +91 99109 47123, WhatsApp us, or fill out the contact form on our website. We'll schedule a free 30-minute consultation to understand your vision, discuss your budget, and create a customised plan for your event in ${fullName}.`,
    },
    {
      question: `Do you provide catering for events in ${fullName}?`,
      answer: `Yes! Perfecplan is both a curator and caterer. We offer multi-cuisine menus — vegetarian, non-vegetarian, and multi-cuisine — with options ranging from budget-friendly to premium luxury dining. All our food is prepared fresh by experienced chefs.`,
    },
  ]
}

// Quick stats
export const LOCATION_COUNT = ALL_LOCATIONS.length

// ─── DIRECTORY GROUPS ──────────────────────────────────────────────
/** Location directory sections (service hubs and /wedding-planner-in), in display order. */
export const LOCATION_GROUPS: { name: string; match: (l: LocationConfig) => boolean }[] = [
  { name: 'Delhi', match: l => !l.isDestination && l.city === 'Delhi' },
  { name: 'Gurgaon', match: l => !l.isDestination && l.city === 'Gurgaon' },
  { name: 'Noida & Greater Noida', match: l => !l.isDestination && (l.city === 'Noida' || l.city === 'Greater Noida') },
  { name: 'Ghaziabad', match: l => !l.isDestination && l.city === 'Ghaziabad' },
  { name: 'Faridabad', match: l => !l.isDestination && l.city === 'Faridabad' },
  { name: 'More of NCR', match: l => !l.isDestination && !['Delhi', 'Gurgaon', 'Noida', 'Greater Noida', 'Ghaziabad', 'Faridabad'].includes(l.city) },
  { name: 'Destination Weddings', match: l => !!l.isDestination },
]

export function getLocationGroups(): { name: string; locations: LocationConfig[] }[] {
  return LOCATION_GROUPS.map(g => ({ name: g.name, locations: ALL_LOCATIONS.filter(g.match) }))
}

/**
 * "Nearby" links: the next `n` areas in the same directory group (wrapping),
 * topped up from the start of ALL_LOCATIONS when the group is small.
 */
export function getNearbyLocations(loc: LocationConfig, n: number): LocationConfig[] {
  const group = getLocationGroups().find(g => g.locations.includes(loc))?.locations ?? ALL_LOCATIONS
  const i = group.indexOf(loc)
  const out: LocationConfig[] = []
  for (let k = 1; k < group.length && out.length < n; k++) out.push(group[(i + k) % group.length])
  for (const l of ALL_LOCATIONS) {
    if (out.length >= n) break
    if (l !== loc && !out.includes(l)) out.push(l)
  }
  return out
}
