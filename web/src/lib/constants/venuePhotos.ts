/**
 * Banquet and venue pictures for location pages, and one picture per service.
 *
 * `venues/*` and `services/*` are AI-generated concepts (Google Flow): they show
 * the kind of hall an area is known for, never a named venue, and the page says
 * so. `events/*` are photos of events Perfecplan hosted.
 * All are exported by tools/media.py to public/img/<id>-{700,1600}.webp.
 */

const VENUE_CAPTIONS: Record<string, string> = {
  'venues/lutyens': 'Colonnaded ballroom',
  'venues/haveli': 'Haveli courtyard with a mandap',
  'venues/farmhouse': 'Farmhouse lawn after dark',
  'venues/boutique': 'Boutique banquet hall',
  'venues/punjabi': 'Grand banquet hall in red and gold',
  'venues/hotel': 'Hotel ballroom',
  'venues/skyline': 'Glass-walled ballroom',
  'venues/bungalow': 'Bungalow garden mandap',
  'venues/sangeet-hall': 'Banquet hall set for a sangeet',
  'venues/community': 'Family banquet hall',
  'venues/rooftop': 'Rooftop dinner',
  'venues/glasshouse': 'Garden glasshouse',
  'venues/stone-terrace': 'Stone terrace ceremony',
  'venues/pandal': 'Draped wedding pandal',
  'venues/lawn-hall': 'Banquet hall opening to a lawn',
  'venues/convention': 'Large reception hall',
  'venues/gurgaon': 'Clubhouse banquet hall',
  'venues/noida': 'Marble banquet hall',
  'events/wed-mandap': 'The mandap at a wedding we hosted',
  'events/wed-stage': 'The stage at a wedding we hosted',
  'events/haldi-stage': 'A haldi we set up in a garden',
  'events/gala-arch': 'A floral entrance we built',
  'events/prem-stage': 'Our Premiere Night stage, Chattarpur',
}

/** Two looks per area: the first is the page hero. Grouped by the kind of venue the area is known for. */
const DELHI_LOOKS: [looks: [string, string], areas: string][] = [
  // South Delhi homes and boutique halls
  [['venues/boutique', 'venues/rooftop'], 'south-delhi greater-kailash defence-colony lajpat-nagar green-park safdarjung jangpura new-friends-colony hauz-khas saket malviya-nagar panchsheel-park andrews-ganj amar-colony east-of-kailash alaknanda chittaranjan-park sukhdev-vihar nehru-nagar gautam-nagar yusuf-sarai kalkaji khan-market'],
  // Lutyens and diplomatic
  [['venues/hotel', 'venues/lutyens'], 'chanakyapuri vasant-vihar shanti-niketan anand-niketan moti-bagh rk-puram bhikaji-cama-place netaji-nagar sarojini-nagar munirka'],
  // Central Delhi
  [['venues/lutyens', 'venues/bungalow'], 'central-delhi connaught-place golf-links sundar-nagar lodhi-colony lodi-estate jor-bagh nizamuddin sunder-nursery'],
  // Farmhouse belt
  [['venues/farmhouse', 'venues/lawn-hall'], 'chattarpur chhatarpur-extension chhattarpur-mandir ghitorni sultanpur najafgarh mundka'],
  // Mehrauli
  [['venues/stone-terrace', 'venues/glasshouse'], 'mehrauli qutub-institutional-area lado-sarai'],
  // Vasant Kunj
  [['venues/glasshouse', 'venues/farmhouse'], 'vasant-kunj'],
  // Airport hotels
  [['venues/skyline', 'venues/hotel'], 'aerocity mahipalpur'],
  // Old Delhi
  [['venues/haveli', 'venues/pandal'], 'old-delhi chandni-chowk daryaganj'],
  // Civil Lines and north
  [['venues/bungalow', 'venues/lutyens'], 'civil-lines north-delhi'],
  // North-west banquets
  [['venues/sangeet-hall', 'venues/punjabi'], 'rohini pitampura shalimar-bagh ashok-vihar model-town'],
  // West Delhi banquets
  [['venues/punjabi', 'venues/pandal'], 'west-delhi punjabi-bagh rajouri-garden kirti-nagar moti-nagar tagore-garden hari-nagar tilak-nagar paschim-vihar naraina'],
  // West Delhi halls
  [['venues/pandal', 'venues/sangeet-hall'], 'janakpuri vikaspuri uttam-nagar fateh-nagar karol-bagh patel-nagar rajendra-nagar'],
  // Dwarka
  [['venues/lawn-hall', 'venues/pandal'], 'dwarka'],
  // East Delhi
  [['venues/community', 'venues/convention'], 'east-delhi laxmi-nagar preet-vihar mayur-vihar ip-extension patparganj karkardooma shahdara'],
  // South-east halls
  [['venues/convention', 'venues/community'], 'okhla jasola sarita-vihar nehru-place govindpuri sangam-vihar badarpur tughlaqabad'],
  // First pages outside Delhi
  [['venues/gurgaon', 'venues/skyline'], 'gurgaon'],
  [['venues/noida', 'venues/convention'], 'noida'],
]

const OUR_EVENTS = ['events/wed-mandap', 'events/haldi-stage', 'events/gala-arch', 'events/wed-stage', 'events/prem-stage']

/** Concept hero, second concept, then a real photo from one of our events. */
export const VENUE_PHOTOS: Record<string, string[]> = Object.fromEntries(
  DELHI_LOOKS.flatMap(([looks, areas]) => areas.split(' ').map(slug => [slug, looks] as const))
    .map(([slug, looks], i) => [slug, [...looks, OUR_EVENTS[i % OUR_EVENTS.length]]]),
)

/** Services with a photo from our own events; the rest use a concept picture. */
const SERVICE_EVENT_PHOTOS: Record<string, string> = {
  'wedding-planning': 'events/wed-mandap',
  'mehendi-ceremony': 'events/mehendi-hands',
  'sangeet-night': 'events/wed-dance',
  'haldi-ceremony': 'events/haldi-stage',
  'wedding-reception': 'events/gala-chandelier',
  'engagement-ceremony': 'events/wed-stage',
  'corporate-event': 'events/namo-hall-wide',
  'destination-wedding': 'venues/haveli',
  'pre-wedding-shoot': 'venues/stone-terrace',
  'diwali-party': 'events/diwali-courtyard',
  'festival-party': 'events/diwali-lawn',
}
export const servicePhoto = (slug: string) => SERVICE_EVENT_PHOTOS[slug] ?? `services/${slug}`

export const isConcept = (id: string) => id.startsWith('venues/') || id.startsWith('services/')
export const venueCaption = (id: string): string | undefined => VENUE_CAPTIONS[id]

/** Path without the -700/-1600.webp ending. Bare ids are place photos. */
export const photoBase = (id: string) => (/^(venues|events|services)\//.test(id) ? `/img/${id}` : `/img/places/${id}`)
