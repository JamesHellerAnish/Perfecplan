/**
 * 25 Event Services for Perfecplan — each generates its own SEO page.
 * Also used in cross-product pages: /[service]-in-[location]
 */

export interface ServiceConfig {
  slug: string
  name: string
  shortName: string
  description: string
  longDescription: string
  icon: string
  keywords: string[]
  heroImage?: string
  faqTemplates: { question: string; answer: string }[]
}

function svc(
  slug: string,
  name: string,
  shortName: string,
  description: string,
  longDescription: string,
  icon: string,
  keywords: string[],
): ServiceConfig {
  return {
    slug,
    name,
    shortName,
    description,
    longDescription,
    icon,
    keywords,
    faqTemplates: [], // generated dynamically per location
  }
}

export const SERVICES: ServiceConfig[] = [
  svc(
    'wedding-planning',
    'Wedding Planning',
    'Wedding Planner',
    'Complete wedding planning from mehendi to reception — curated with 15+ years of heritage expertise.',
    'Your complete wedding journey, expertly planned from the very first consultation to the grand farewell. We handle venue selection, decor, catering, entertainment, photography, guest management, and day-of coordination. From intimate 50-guest celebrations to grand 2000+ guest royal weddings, Perfecplan ensures every ritual, every moment, and every detail is flawless. Our 2nd-generation expertise in Indian weddings means we understand traditions deeply — whether it\'s a Punjabi wedding, Marwari shaadi, or a modern fusion celebration.',
    'fas fa-ring',
    ['wedding planner', 'shaadi planner', 'wedding event management', 'wedding organiser', 'marriage planner', 'vivah planner'],
  ),
  svc(
    'mehendi-ceremony',
    'Mehendi Ceremony Planning',
    'Mehendi Planner',
    'Beautiful mehendi ceremonies with stunning decor, live mehendi artists, and vibrant entertainment.',
    'Transform your mehendi ceremony into a vibrant celebration of color and tradition. We curate every element — from sourcing the finest Rajasthani mehendi artists and setting up Instagram-worthy decor with marigold installations, to arranging live music, dhol players, and delicious chaat counters. Whether you prefer a poolside mehendi at a farmhouse or an intimate terrace ceremony, we create the perfect ambiance for this joyful pre-wedding ritual.',
    'fas fa-paint-brush',
    ['mehendi ceremony planner', 'mehndi function organiser', 'mehendi decor', 'mehendi night'],
  ),
  svc(
    'sangeet-night',
    'Sangeet Night Planning',
    'Sangeet Planner',
    'High-energy sangeet nights with choreography, DJ, live performances, and spectacular stage setups.',
    'The sangeet is the heartbeat of every Indian wedding — and we make it unforgettable. From professional choreography for family performances and celebrity DJ setups to LED dance floors, fog machines, and cinematic lighting, we transform any venue into a Bollywood-worthy stage. Our sangeet packages include everything: performance coordination, sound engineering, photographer briefing, and even a backup power setup so the party never stops.',
    'fas fa-music',
    ['sangeet night planner', 'sangeet organiser', 'sangeet event management', 'sangeet ceremony'],
  ),
  svc(
    'haldi-ceremony',
    'Haldi Ceremony Planning',
    'Haldi Planner',
    'Bright, joyful haldi ceremonies with traditional yellow-themed decor and heartfelt celebrations.',
    'The haldi ceremony is a beautiful, intimate pre-wedding ritual and we make sure it\'s as special as the wedding itself. We design sun-kissed yellow decor with marigold garlands, traditional brass urlis, turmeric-inspired table settings, and playful photo props. Our coordination covers everything from sourcing organic haldi and rose water to arranging live folk music and coordinating the ceremony flow.',
    'fas fa-sun',
    ['haldi ceremony planner', 'haldi function organiser', 'haldi decor', 'haldi event'],
  ),
  svc(
    'wedding-reception',
    'Wedding Reception Planning',
    'Reception Planner',
    'Grand wedding receptions with luxury decor, multi-cuisine catering, and world-class entertainment.',
    'The reception is your grand debut as a married couple — and we make it extraordinary. From red-carpet entries and elaborate stage setups to multi-cuisine buffets, premium bar service, and live entertainment, every element is designed to impress. We specialize in both intimate 100-guest dinners at boutique venues and lavish 1000+ guest receptions at 5-star banquet halls across Delhi NCR.',
    'fas fa-glass-cheers',
    ['wedding reception planner', 'reception event management', 'reception organiser', 'reception party'],
  ),
  svc(
    'engagement-ceremony',
    'Engagement Ceremony Planning',
    'Engagement Planner',
    'Elegant engagement ceremonies with ring exchange setups, decor, and celebration planning.',
    'Mark the beginning of your forever with a beautifully curated engagement ceremony. We design intimate and elegant setups — from ring exchange stages with floral arches and soft lighting to gourmet catering and photography. Whether it\'s a close-family affair at home or a grand celebration at a venue, we ensure every detail reflects your love story.',
    'fas fa-gem',
    ['engagement planner', 'engagement ceremony organiser', 'ring ceremony planner', 'sagai planner'],
  ),
  svc(
    'roka-ceremony',
    'Roka Ceremony Planning',
    'Roka Planner',
    'Intimate roka ceremonies with traditional decor, gift curation, and family celebration planning.',
    'The roka ceremony is the first formal step in bringing two families together, and we make it warm, elegant, and memorable. We handle traditional decor with fresh flowers, curate gift baskets for both families, arrange catering with a mix of sweets and savouries, and coordinate the ceremony flow. Our attention to cultural details ensures every tradition is honoured.',
    'fas fa-heart',
    ['roka ceremony planner', 'roka function organiser', 'roka event management'],
  ),
  svc(
    'birthday-party',
    'Birthday Party Planning',
    'Birthday Planner',
    'Stunning themed birthday parties for all ages — from kids\' parties to milestone celebrations.',
    'Whether it\'s a magical unicorn party for your little one, a Bollywood-themed bash for a 30th, or an elegant golden jubilee celebration for 50th, we create birthday parties that wow. Our services include themed decor, custom cakes, entertainment (magicians, DJs, live bands), catering, photography, and complete event coordination. We\'ve planned 500+ birthday celebrations across Delhi NCR.',
    'fas fa-birthday-cake',
    ['birthday party planner', 'birthday organiser', 'birthday event management', 'kids birthday planner'],
  ),
  svc(
    'anniversary-celebration',
    'Anniversary Celebration Planning',
    'Anniversary Planner',
    'Romantic and memorable anniversary celebrations — from intimate dinners to grand parties.',
    'Celebrate your love story with an anniversary event that\'s as special as the day you said "I do." We plan everything from intimate candlelight dinners with live violin to grand 25th and 50th anniversary parties with family and friends. Our expertise covers silver jubilee celebrations, golden anniversary galas, and romantic surprise setups.',
    'fas fa-heart',
    ['anniversary party planner', 'anniversary celebration organiser', 'wedding anniversary event'],
  ),
  svc(
    'corporate-event',
    'Corporate Event Management',
    'Corporate Event Planner',
    'Professional corporate events — conferences, product launches, team outings, and gala dinners.',
    'Elevate your brand with flawlessly executed corporate events. From product launches and press conferences to annual galas, award ceremonies, and team-building retreats, we deliver professional event management with impeccable attention to detail. Our corporate services include venue sourcing, AV setup, branding, catering, hospitality, and guest management.',
    'fas fa-building',
    ['corporate event management', 'corporate event planner', 'company event organiser', 'corporate party planner'],
  ),
  svc(
    'holi-party',
    'Holi Party Planning',
    'Holi Party Planner',
    'Vibrant Holi parties with rain dance, DJ, organic colours, and farmhouse celebrations.',
    'Celebrate the festival of colours in style with our curated Holi party experiences. We organise everything — from rain dance setups and DJ stages at luxury farmhouses to organic colour stations, thandai bars, and delicious street food counters. Our Holi events are legendary in Delhi NCR, attracting 200-500 guests with non-stop music, dancing, and celebration.',
    'fas fa-palette',
    ['holi party planner', 'holi event organiser', 'holi party Delhi', 'holi celebration planner'],
  ),
  svc(
    'diwali-party',
    'Diwali Party Planning',
    'Diwali Party Planner',
    'Spectacular Diwali celebrations with traditional decor, fireworks coordination, and festive catering.',
    'Light up your Diwali with a celebration that blends tradition and glamour. We create stunning Diwali parties with diyas, rangoli installations, fairy lights, traditional decor, and coordinated fireworks displays. Our Diwali packages include festive catering with traditional mithai, live music, and entertainment — perfect for family gatherings, society events, or corporate Diwali parties.',
    'fas fa-fire',
    ['diwali party planner', 'diwali celebration organiser', 'diwali event management'],
  ),
  svc(
    'pool-party',
    'Pool Party Planning',
    'Pool Party Planner',
    'Fun-filled pool parties at luxury farmhouses with DJ, BBQ, games, and entertainment.',
    'Dive into the ultimate pool party experience at Delhi NCR\'s best farmhouses. We handle everything — from floating decor and poolside lounges to DJ setups, BBQ stations, cocktail bars, and fun water activities. Perfect for birthdays, bachelor/bachelorette parties, corporate team outings, or just a weekend celebration with friends.',
    'fas fa-swimming-pool',
    ['pool party planner', 'pool party organiser Delhi', 'farmhouse pool party', 'pool party event management'],
  ),
  svc(
    'destination-wedding',
    'Destination Wedding Planning',
    'Destination Wedding Planner',
    'Dream destination weddings across India — Udaipur, Jaipur, Goa, Rishikesh, and more.',
    'Turn your wedding into a magical multi-day getaway at India\'s most stunning destinations. From the palaces of Udaipur and the forts of Jaipur to the beaches of Goa and the mountains of Rishikesh, we plan every detail of your destination wedding — travel logistics, hotel blocks, local vendor coordination, multi-day itineraries, and seamless guest management.',
    'fas fa-plane',
    ['destination wedding planner', 'destination wedding India', 'Udaipur wedding planner', 'Goa wedding planner'],
  ),
  svc(
    'pre-wedding-shoot',
    'Pre-Wedding Shoot Coordination',
    'Pre-Wedding Shoot Planner',
    'Stunning pre-wedding shoots with top photographers, unique locations, and creative concepts.',
    'Create magical memories before the big day with our pre-wedding shoot coordination services. We connect you with Delhi NCR\'s top photographers, scout unique locations (from Lodhi Garden and Hauz Khas Village to luxury resorts), plan creative concepts and themes, and coordinate wardrobe and styling. Our packages include both photo and cinematic video shoots.',
    'fas fa-camera',
    ['pre-wedding shoot planner', 'pre-wedding photoshoot Delhi', 'couple photoshoot organiser'],
  ),
  svc(
    'baraat-entry',
    'Baraat Entry Planning',
    'Baraat Entry Planner',
    'Grand baraat entries with dhol, band baaja, fireworks, horse/vintage car, and LED setups.',
    'Make the groom\'s arrival the most spectacular moment of the wedding. We plan grand baraat entries with traditional dhol players, band baaja, LED baraat carts, fireworks, vintage cars or decorated horses, and coordinated pyrotechnics. From the baraat route planning to the milni ceremony coordination, every moment is choreographed for maximum impact.',
    'fas fa-horse-head',
    ['baraat entry planner', 'baraat organiser', 'grand baraat Delhi', 'baraat entry ideas'],
  ),
  svc(
    'cocktail-party',
    'Cocktail Party Planning',
    'Cocktail Party Planner',
    'Sophisticated cocktail parties with premium bars, live music, and elegant ambiance.',
    'Host an unforgettable cocktail evening with Perfecplan. We curate sophisticated cocktail parties with premium bar setups, expert mixologists, gourmet canapés, live jazz or DJ music, and elegant lounge-style decor. Perfect for pre-wedding celebrations, corporate networking events, or milestone celebrations.',
    'fas fa-cocktail',
    ['cocktail party planner', 'cocktail event organiser', 'cocktail night Delhi'],
  ),
  svc(
    'kitty-party',
    'Kitty Party Planning',
    'Kitty Party Planner',
    'Fun and stylish kitty parties with themed decor, games, food, and entertainment.',
    'Elevate your kitty party from ordinary to extraordinary. We plan themed kitty parties with creative decor, engaging games and activities, gourmet food and drinks, live entertainment, and photo booth setups. Whether it\'s at a farmhouse, restaurant, or your own home, we make every kitty party a memorable experience.',
    'fas fa-users',
    ['kitty party planner', 'kitty party organiser Delhi', 'ladies party planner'],
  ),
  svc(
    'baby-shower',
    'Baby Shower Planning',
    'Baby Shower Planner',
    'Adorable baby shower celebrations with themed decor, games, gifts, and heartfelt moments.',
    'Welcome the newest member of your family with a beautifully planned baby shower. We create dreamy setups with pastel decor, customised backdrops, balloon installations, game stations, a gift table, and a dessert spread. Our baby shower packages include photography, personalised favours, and complete event coordination.',
    'fas fa-baby',
    ['baby shower planner', 'baby shower organiser Delhi', 'godh bharai planner'],
  ),
  svc(
    'house-warming',
    'House Warming Ceremony Planning',
    'House Warming Planner',
    'Traditional griha pravesh and house warming celebrations with puja coordination and catering.',
    'Bless your new home with a beautifully organised griha pravesh ceremony and house warming party. We coordinate the puja arrangements with pandit ji, set up traditional decor with flowers and rangoli, arrange catering for family and guests, and plan the celebration party. Our packages cover both the religious ceremony and the party that follows.',
    'fas fa-home',
    ['house warming planner', 'griha pravesh planner', 'house warming party organiser'],
  ),
  svc(
    'retirement-party',
    'Retirement Party Planning',
    'Retirement Party Planner',
    'Memorable retirement celebrations honouring careers with elegant events and heartfelt tributes.',
    'Celebrate a lifetime of achievement with a retirement party that truly honours the retiree. We plan elegant events with personalised decor, tribute videos, memory walls, gourmet catering, and entertainment. Whether it\'s an intimate family dinner or a grand corporate send-off, we make retirement celebrations meaningful and memorable.',
    'fas fa-award',
    ['retirement party planner', 'farewell party organiser', 'retirement celebration Delhi'],
  ),
  svc(
    'naming-ceremony',
    'Naming Ceremony Planning',
    'Naming Ceremony Planner',
    'Beautiful naming ceremonies (Naamkaran) with traditional decor, puja arrangements, and celebration.',
    'Welcome your little one to the world with a beautifully planned naming ceremony. We coordinate the naamkaran puja with pandit ji, create adorable themed decor, arrange catering with both traditional and modern menus, and set up photography to capture every precious moment.',
    'fas fa-baby-carriage',
    ['naming ceremony planner', 'naamkaran planner', 'naming ceremony organiser Delhi'],
  ),
  svc(
    'new-year-party',
    'New Year Party Planning',
    'New Year Party Planner',
    'Epic New Year\'s Eve parties with countdown, DJ, fireworks, and luxury celebrations.',
    'Ring in the new year with the biggest party of the year! We organise spectacular NYE celebrations at farmhouses and premium venues across Delhi NCR — with countdown setups, DJ and live performances, premium bars, gourmet dinners, fireworks coordination, and party favours. Our NYE events are the most sought-after in Delhi NCR.',
    'fas fa-glass-cheers',
    ['new year party planner', 'NYE party organiser Delhi', 'new year celebration planner'],
  ),
  svc(
    'bachelor-bachelorette',
    'Bachelor & Bachelorette Party Planning',
    'Bachelor Party Planner',
    'Wild and fun bachelor/bachelorette parties at farmhouses, resorts, and unique venues.',
    'Give the bride or groom the send-off they deserve with an epic bachelor or bachelorette party. We plan everything — from pool party setups at private farmhouses and camping adventures to spa retreats and pub crawls. Our packages include themed decor, games, entertainment, catering, and complete coordination.',
    'fas fa-champagne-glasses',
    ['bachelor party planner', 'bachelorette party organiser', 'stag party Delhi'],
  ),
  svc(
    'festival-party',
    'Festival Party Planning',
    'Festival Party Planner',
    'Spectacular festival celebrations — Lohri, Navratri, Eid, Christmas, and community events.',
    'Celebrate every festival in grand style with Perfecplan. We organise spectacular festival parties for Lohri (bonfire setups), Navratri (garba nights), Eid (iftar parties), Christmas (themed celebrations), and more. Our festival packages include traditional decor, themed entertainment, festive catering, and complete event management.',
    'fas fa-star',
    ['festival party planner', 'Navratri event organiser', 'Lohri party planner', 'Eid party organiser'],
  ),
]

// Helpers
export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  return SERVICES.find(s => s.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map(s => s.slug)
}

/** Generate FAQs for a service, optionally localised to a location */
export function getServiceFAQs(service: ServiceConfig, locationName?: string): { question: string; answer: string }[] {
  const loc = locationName || 'Delhi NCR'
  return [
    {
      question: `How much does ${service.name.toLowerCase()} cost in ${loc}?`,
      answer: `${service.name} costs in ${loc} vary based on guest count, venue, and customisation. For a 100-guest event, expect ₹2-5 lakhs; for 500+ guests, ₹10-30+ lakhs. Contact Perfecplan for a personalised quote — we work with every budget.`,
    },
    {
      question: `How far in advance should I book a ${service.shortName.toLowerCase()} in ${loc}?`,
      answer: `We recommend booking 3-6 months in advance for ${service.name.toLowerCase()} in ${loc}. For peak wedding season (Oct-Feb), book 8-12 months ahead. Contact us early to secure your preferred dates and venues.`,
    },
    {
      question: `What's included in Perfecplan's ${service.name.toLowerCase()} package?`,
      answer: `Our ${service.name.toLowerCase()} packages include venue selection, custom decor, catering (veg/non-veg/multi-cuisine), entertainment (DJ/live music), photography & videography, guest management, and day-of coordination. Every package is fully customisable to your vision.`,
    },
    {
      question: `Does Perfecplan handle ${service.name.toLowerCase()} in ${loc}?`,
      answer: `Absolutely! Perfecplan is ${loc}'s trusted ${service.shortName.toLowerCase()} with 15+ years of experience. We've curated 500+ events across ${loc} and beyond. From intimate 50-guest gatherings to grand 2000+ guest celebrations, we handle it all.`,
    },
    {
      question: `Can I customise my ${service.name.toLowerCase()} package?`,
      answer: `Yes! Every Perfecplan package is 100% customisable. Whether you want a specific theme, particular cuisine, or unique entertainment, we tailor everything to your preferences and budget. Book a free consultation to discuss your vision.`,
    },
  ]
}
