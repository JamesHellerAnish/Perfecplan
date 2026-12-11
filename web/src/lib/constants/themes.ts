/**
 * Wedding themes for programmatic SEO pages.
 * Each theme generates /wedding-themes/[slug]
 */

export interface ThemeConfig {
  slug: string
  name: string
  description: string
  longDescription: string
  colors: string[]
  keywords: string[]
}

export const THEMES: ThemeConfig[] = [
  { slug: 'royal-rajasthani', name: 'Royal Rajasthani Wedding', description: 'A regal Rajasthani wedding with royal decor, folk music, and traditional grandeur.', longDescription: 'Transform your wedding into a royal Rajasthani affair with palatial decor featuring ornate jharokhas, vibrant bandhani fabrics, brass lanterns, and marigold installations. Complete with Rajasthani folk musicians, puppet shows, and traditional cuisine served in copper thalis. Perfect for couples who love the grandeur of Rajputana heritage.', colors: ['Gold', 'Maroon', 'Red'], keywords: ['rajasthani wedding theme', 'royal wedding decor', 'rajput wedding style'] },
  { slug: 'pastel-floral', name: 'Pastel Floral Wedding', description: 'A dreamy pastel wedding with cascading florals, soft lighting, and romantic ambiance.', longDescription: 'Create a fairy-tale wedding with soft pastel hues — blush pink, lavender, sage green, and ivory. Cascading floral arrangements with roses, peonies, and baby\'s breath adorn every corner. Sheer drapes, crystal chandeliers, and warm fairy lights create a romantic, ethereal atmosphere that\'s perfect for both indoor and outdoor ceremonies.', colors: ['Blush Pink', 'Lavender', 'Ivory'], keywords: ['pastel wedding theme', 'floral wedding decor', 'romantic wedding theme'] },
  { slug: 'bollywood-glam', name: 'Bollywood Glamour Wedding', description: 'A glamorous Bollywood-inspired wedding with stunning stage setups and high-energy entertainment.', longDescription: 'Bring the magic of Bollywood to your wedding with dazzling stage setups, LED dance floors, dramatic lighting, and Bollywood-style choreography. Features celebrity-style entry sequences, movie-themed photo ops, and high-energy DJ performances. Perfect for couples who love drama, glamour, and non-stop entertainment.', colors: ['Gold', 'Black', 'Red'], keywords: ['bollywood wedding theme', 'glamour wedding', 'bollywood style wedding'] },
  { slug: 'rustic-vintage', name: 'Rustic Vintage Wedding', description: 'A charming rustic wedding with wooden accents, mason jars, and countryside vibes.', longDescription: 'Embrace the beauty of simplicity with a rustic vintage wedding theme. Think wooden mandaps, mason jar centrepieces, burlap runners, vintage lanterns, and wildflower arrangements. Barn-style seating, kraft paper menus, and fairy-light canopies create a warm, intimate atmosphere. Perfect for farmhouse weddings and garden celebrations.', colors: ['Brown', 'Cream', 'Forest Green'], keywords: ['rustic wedding theme', 'vintage wedding decor', 'farmhouse wedding theme'] },
  { slug: 'south-indian', name: 'South Indian Wedding', description: 'A traditional South Indian wedding with temple-style decor, banana leaf dining, and classical music.', longDescription: 'Celebrate your union with the timeless elegance of South Indian traditions. Temple-style mandaps with intricate kolam designs, banana leaf feast spreads, jasmine and marigold garlands, traditional nadaswaram music, and silk-draped venues. We honour every ritual with authenticity while adding modern touches for a truly memorable celebration.', colors: ['Gold', 'White', 'Green'], keywords: ['south indian wedding theme', 'tamil wedding planner', 'telugu wedding planner'] },
  { slug: 'mughal-elegance', name: 'Mughal Elegance Wedding', description: 'An opulent Mughal-era inspired wedding with marble textures, mogra flowers, and regal dining.', longDescription: 'Step into the grandeur of the Mughal era with a wedding that exudes opulence and sophistication. Marble-textured stages, mogra and rose petal pathways, ornate arches, rich velvet drapes, and traditional Awadhi cuisine create an atmosphere of imperial luxury. Features qawwali performances and sherwani-style table settings.', colors: ['Ivory', 'Gold', 'Emerald'], keywords: ['mughal wedding theme', 'nawabi wedding', 'royal muslim wedding'] },
  { slug: 'beach-destination', name: 'Beach Destination Wedding', description: 'A sun-kissed beach wedding with ocean views, sandy aisles, and tropical decor.', longDescription: 'Say "I do" with the ocean as your backdrop. Beach destination weddings feature sandy aisles, driftwood mandaps, tropical floral arrangements, seashell accents, and barefoot-on-the-beach ceremonies. Sunset cocktail hours, beach bonfire dinners, and starlit receptions create an unforgettable experience in Goa, Kerala, or any coastal destination.', colors: ['Turquoise', 'Coral', 'White'], keywords: ['beach wedding theme', 'destination wedding beach', 'goa wedding theme'] },
  { slug: 'garden-enchanted', name: 'Enchanted Garden Wedding', description: 'A magical garden wedding with fairy lights, lush greenery, and whimsical decor.', longDescription: 'Create a magical wonderland with an enchanted garden wedding theme. Lush green arches, hanging floral installations, moss-covered pathways, butterfly motifs, and thousands of fairy lights transform any garden venue into a storybook setting. Features open-air dining, garden games, and nature-inspired table settings.', colors: ['Green', 'White', 'Gold'], keywords: ['garden wedding theme', 'enchanted forest wedding', 'outdoor wedding theme'] },
  { slug: 'minimalist-modern', name: 'Minimalist Modern Wedding', description: 'A sleek, contemporary wedding with clean lines, geometric shapes, and understated elegance.', longDescription: 'Less is more with a minimalist modern wedding. Clean geometric shapes, monochromatic colour palettes, acrylic signage, architectural floral arrangements, and streamlined table settings create a sophisticated, Instagram-worthy aesthetic. Perfect for couples who appreciate contemporary design and understated luxury.', colors: ['White', 'Black', 'Grey'], keywords: ['minimalist wedding theme', 'modern wedding decor', 'contemporary wedding'] },
  { slug: 'punjabi-traditional', name: 'Punjabi Traditional Wedding', description: 'A vibrant Punjabi wedding with bhangra, dhol, and colourful celebrations.', longDescription: 'Celebrate love the Punjabi way with vibrant phulkari decor, dhol beats, bhangra performances, and hearty Punjabi cuisine. Features traditional jaggo night, chooda ceremony, and kalire rituals — all coordinated with authentic Punjabi flair. Colourful bangles, paranda-decorated mandaps, and non-stop energy define this wedding theme.', colors: ['Hot Pink', 'Orange', 'Red'], keywords: ['punjabi wedding theme', 'punjabi shaadi', 'bhangra wedding'] },
  { slug: 'winter-wonderland', name: 'Winter Wonderland Wedding', description: 'A magical winter wedding with snowy whites, crystal accents, and cozy elegance.', longDescription: 'Embrace the romance of winter with a wedding that sparkles like freshly fallen snow. White and silver decor, crystal chandeliers, faux snow installations, candlelit pathways, and cozy velvet seating create a magical winter atmosphere. Hot chocolate stations, mulled wine bars, and warm pashmina favours keep guests comfortable in style.', colors: ['White', 'Silver', 'Ice Blue'], keywords: ['winter wedding theme', 'december wedding decor', 'christmas wedding'] },
  { slug: 'royal-marwari', name: 'Royal Marwari Wedding', description: 'A grand Marwari wedding with traditional rituals, elaborate decor, and lavish feasting.', longDescription: 'Experience the grandeur of a Marwari wedding with its rich traditions and elaborate celebrations. Traditional torans, bandhani canopies, intricate rangoli, and stunning mandap designs honour Marwari heritage. Features traditional bhaat ceremony, phera mandap with Vedic rituals, and sumptuous Rajasthani thali dining.', colors: ['Red', 'Gold', 'Orange'], keywords: ['marwari wedding theme', 'marwadi shaadi', 'rajasthani marwari wedding'] },
  { slug: 'tropical-paradise', name: 'Tropical Paradise Wedding', description: 'A vibrant tropical wedding with exotic flowers, palm fronds, and island vibes.', longDescription: 'Transport your guests to a tropical paradise with exotic monstera leaves, bird of paradise flowers, palm frond installations, and vibrant colour pops. Tiki bars, tropical fruit displays, and island-style entertainment create a fun, relaxed atmosphere perfect for summer celebrations and poolside parties.', colors: ['Green', 'Yellow', 'Pink'], keywords: ['tropical wedding theme', 'summer wedding decor', 'island wedding theme'] },
  { slug: 'art-deco', name: 'Art Deco Wedding', description: 'A glamorous Art Deco wedding with 1920s-inspired geometric designs and luxury details.', longDescription: 'Channel the roaring twenties with a glamorous Art Deco wedding theme. Gold geometric patterns, black and gold colour schemes, feather centrepieces, vintage crystal glassware, and jazz band entertainment create an atmosphere of old-world glamour and sophistication.', colors: ['Gold', 'Black', 'Emerald'], keywords: ['art deco wedding', '1920s wedding theme', 'great gatsby wedding'] },
  { slug: 'eco-green', name: 'Eco-Friendly Green Wedding', description: 'A sustainable wedding with organic decor, biodegradable materials, and eco-conscious planning.', longDescription: 'Celebrate your love while caring for the planet. Eco-friendly weddings feature organic floral arrangements, potted plant centrepieces, biodegradable confetti, recycled paper stationery, farm-to-table dining, and upcycled decor. A beautiful way to start your life together with minimal environmental impact.', colors: ['Green', 'Earth Tones', 'White'], keywords: ['eco friendly wedding', 'sustainable wedding', 'green wedding theme'] },
  { slug: 'palace-heritage', name: 'Palace Heritage Wedding', description: 'A majestic palace wedding in India\'s heritage properties with royal hospitality.', longDescription: 'Live your fairy tale in a real palace. Heritage palace weddings in Rajasthan, Madhya Pradesh, and other states offer unparalleled grandeur — think mirror-work halls, courtyard ceremonies, royal processions, and maharaja-style hospitality. We coordinate with heritage hotels and palace properties to create truly regal celebrations.', colors: ['Royal Blue', 'Gold', 'Ivory'], keywords: ['palace wedding india', 'heritage hotel wedding', 'royal palace wedding'] },
  { slug: 'boho-chic', name: 'Boho Chic Wedding', description: 'A free-spirited bohemian wedding with dreamcatchers, macrame, and earthy tones.', longDescription: 'Embrace your free spirit with a boho chic wedding featuring macrame backdrops, dreamcatcher installations, mismatched vintage furniture, pampas grass arrangements, and earth-toned colour palettes. Perfect for outdoor celebrations with a relaxed, eclectic vibe.', colors: ['Terracotta', 'Cream', 'Sage'], keywords: ['boho wedding theme', 'bohemian wedding decor', 'boho chic wedding'] },
  { slug: 'lavender-dreams', name: 'Lavender Dreams Wedding', description: 'A serene lavender-themed wedding with purple hues, fragrant flowers, and dreamy ambiance.', longDescription: 'Immerse your celebration in the calming beauty of lavender. Purple-hued decor with fresh lavender bouquets, wisteria hangings, amethyst crystal accents, and soft lilac lighting create a dreamy, romantic atmosphere. Features lavender-infused cocktails and purple ombre dessert displays.', colors: ['Lavender', 'Purple', 'Silver'], keywords: ['lavender wedding theme', 'purple wedding decor', 'violet wedding'] },
  { slug: 'golden-jubilee', name: 'Golden Jubilee Celebration', description: 'A grand golden-themed celebration for milestone anniversaries and jubilee events.', longDescription: 'Celebrate a golden milestone with opulent gold-themed decor featuring metallic accents, gold sequin tablecloths, champagne towers, and a tribute wall showcasing decades of memories. Perfect for 50th wedding anniversaries, golden jubilees, and milestone celebrations.', colors: ['Gold', 'Champagne', 'White'], keywords: ['golden jubilee celebration', '50th anniversary theme', 'golden wedding anniversary'] },
  { slug: 'sangeet-carnival', name: 'Sangeet Carnival Night', description: 'A carnival-themed sangeet with fun games, food stalls, and high-energy entertainment.', longDescription: 'Turn your sangeet into an epic carnival night with game booths, food stalls, cotton candy machines, ferris wheel photo backdrops, neon lights, and a massive dance floor. Features professional choreography, DJ battles, and unlimited fun. The most Instagrammable sangeet theme for 2026!', colors: ['Neon', 'Yellow', 'Red'], keywords: ['sangeet theme ideas', 'carnival sangeet', 'unique sangeet themes'] },
  { slug: 'sufi-night', name: 'Sufi Night Wedding', description: 'A soulful Sufi-themed wedding night with qawwali, candlelight, and mystical decor.', longDescription: 'Create a deeply soulful experience with a Sufi night theme. Candlelit pathways, white and gold drapes, rose petal carpets, and live qawwali performances by renowned artists. Features traditional Awadhi cuisine, attar (perfume) stations, and an atmosphere of spiritual devotion and love.', colors: ['White', 'Gold', 'Deep Red'], keywords: ['sufi night wedding', 'qawwali night', 'sufi theme event'] },
  { slug: 'neon-glow', name: 'Neon Glow Party', description: 'An electrifying neon-themed party with UV lights, glow sticks, and high-energy vibes.', longDescription: 'Light up the night with an electrifying neon glow theme. UV blacklights, neon signs, glow-in-the-dark body paint stations, LED furniture, and fluorescent decor create an unforgettable party atmosphere. Perfect for sangeet nights, bachelor parties, and milestone birthdays.', colors: ['Neon Green', 'Hot Pink', 'Electric Blue'], keywords: ['neon party theme', 'glow in dark party', 'UV light party'] },
  { slug: 'forest-fairy', name: 'Forest Fairy Tale Wedding', description: 'A magical forest-themed wedding with moss, ferns, woodland creatures, and enchanted vibes.', longDescription: 'Step into a storybook with a forest fairy tale wedding. Moss-covered arches, fern arrangements, mushroom centrepieces, woodland creature figurines, and dappled lighting create an enchanted forest atmosphere. Features a rustic wooden mandap surrounded by trees and nature.', colors: ['Forest Green', 'Brown', 'Gold'], keywords: ['forest wedding theme', 'fairy tale wedding', 'woodland wedding'] },
  { slug: 'vintage-bollywood', name: 'Vintage Bollywood Wedding', description: 'A retro Bollywood-inspired wedding with old-world charm and classic Hindi cinema vibes.', longDescription: 'Travel back in time to the golden era of Hindi cinema with a vintage Bollywood wedding theme. Classic movie posters, retro car photo ops, vintage-style invitations, black and white photo booths, and old Bollywood song performances create a nostalgic, charming celebration.', colors: ['Black', 'Gold', 'Red'], keywords: ['vintage bollywood theme', 'retro wedding', 'old bollywood wedding'] },
  { slug: 'cherry-blossom', name: 'Cherry Blossom Wedding', description: 'A delicate cherry blossom themed wedding with pink florals and Japanese-inspired elegance.', longDescription: 'Celebrate love under a canopy of cherry blossoms. Pink and white floral installations, sakura-branch centrepieces, paper lanterns, and Japanese-inspired minimalist decor create a serene, beautiful atmosphere. Features origami details, zen garden elements, and cherry blossom cocktails.', colors: ['Soft Pink', 'White', 'Green'], keywords: ['cherry blossom wedding', 'sakura wedding theme', 'japanese inspired wedding'] },
  { slug: 'masquerade-ball', name: 'Masquerade Ball Wedding', description: 'A mysterious masquerade-themed celebration with ornate masks, velvet, and dramatic flair.', longDescription: 'Add an air of mystery and romance to your celebration with a masquerade ball theme. Ornate Venetian masks, rich velvet drapes, dramatic candelabras, gold filigree details, and a grand reveal moment create an unforgettable evening of elegance and intrigue.', colors: ['Black', 'Gold', 'Deep Purple'], keywords: ['masquerade wedding theme', 'masquerade ball', 'venetian theme wedding'] },
  { slug: 'celestial-starry', name: 'Celestial Starry Night Wedding', description: 'A starry night-themed wedding with celestial decor, constellation motifs, and cosmic wonder.', longDescription: 'Marry under the stars — literally or figuratively — with a celestial wedding theme. Star projections, crescent moon installations, constellation table names, midnight blue drapes, and twinkling lights create a cosmic wonderland. Perfect for evening and night celebrations.', colors: ['Navy Blue', 'Gold', 'Silver'], keywords: ['celestial wedding theme', 'starry night wedding', 'galaxy wedding'] },
  { slug: 'white-luxury', name: 'All-White Luxury Wedding', description: 'A pristine all-white wedding with white flowers, white drapes, and pure elegance.', longDescription: 'The ultimate in understated luxury — an all-white wedding exudes purity and sophistication. White roses, white orchids, white drapes, crystal chandeliers, and white marble-effect staging create a breathtaking, Instagram-worthy celebration. Accented with silver or gold for subtle sparkle.', colors: ['White', 'Silver', 'Crystal'], keywords: ['white wedding theme', 'all white wedding decor', 'luxury white wedding'] },
  { slug: 'marigold-magic', name: 'Marigold Magic Wedding', description: 'A vibrant traditional Indian wedding with marigold installations and desi charm.', longDescription: 'Nothing says Indian wedding like marigolds! Thousands of fresh marigold garlands create stunning mandaps, entrance arches, chandeliers, and photo backdrops. Combined with traditional brass accents, earthen pots, and Rajasthani textiles, this theme is quintessentially Indian and absolutely gorgeous.', colors: ['Orange', 'Yellow', 'Red'], keywords: ['marigold wedding decor', 'desi wedding theme', 'traditional indian wedding'] },
  { slug: 'monsoon-romance', name: 'Monsoon Romance Wedding', description: 'A rainy season-themed wedding celebrating the beauty of monsoon with unique waterproof setups.', longDescription: 'Embrace the monsoon magic with a wedding theme that celebrates rain. Transparent umbrellas as decor, rain curtain installations, blue and green hues, lotus arrangements, and monsoon-proof outdoor setups. Features chai stations, pakora counters, and the romantic atmosphere only monsoons can bring.', colors: ['Blue', 'Green', 'White'], keywords: ['monsoon wedding theme', 'rainy season wedding', 'monsoon wedding ideas'] },
  { slug: 'rose-gold-blush', name: 'Rose Gold & Blush Wedding', description: 'A trendy rose gold wedding with metallic accents, blush florals, and modern romance.', longDescription: 'The trendiest wedding palette of the decade — rose gold and blush create an effortlessly glamorous atmosphere. Rose gold sequin runners, blush peony arrangements, metallic geometric terrariums, and copper accents combine modern style with timeless romance.', colors: ['Rose Gold', 'Blush', 'Ivory'], keywords: ['rose gold wedding theme', 'blush wedding decor', 'rose gold and pink wedding'] },
]

export function getThemeBySlug(slug: string): ThemeConfig | undefined {
  return THEMES.find(t => t.slug === slug)
}

export function getAllThemeSlugs(): string[] {
  return THEMES.map(t => t.slug)
}

/** Swatch colour for every palette name used in THEMES[].colors. */
export const COLOR_HEX: Record<string, string> = {
  Gold: '#C9A96E',
  Black: '#1E1A1A',
  Emerald: '#1F7A57',
  Turquoise: '#3FC1C0',
  Coral: '#F27A62',
  White: '#FFFFFF',
  Terracotta: '#C4623F',
  Cream: '#F6EEDB',
  Sage: '#A8B89A',
  Red: '#C41E3A',
  'Navy Blue': '#1E2E5A',
  Silver: '#C8CBD0',
  'Soft Pink': '#F7D5DC',
  Green: '#3E8E4E',
  'Earth Tones': '#A57A52',
  'Forest Green': '#2F5A3A',
  Brown: '#7A4E2D',
  Champagne: '#EAD9B8',
  Lavender: '#C8B6E2',
  Purple: '#7B3FA0',
  Orange: '#F08A2A',
  Yellow: '#F4CE3A',
  'Deep Purple': '#4B1F6F',
  Grey: '#9A9494',
  Blue: '#2F5DA8',
  Ivory: '#FFFDF3',
  'Neon Green': '#6BF178',
  'Hot Pink': '#E8408A',
  'Electric Blue': '#2E6BFF',
  'Royal Blue': '#2B4DB0',
  'Blush Pink': '#F4C6CF',
  'Rose Gold': '#D8A48F',
  Blush: '#F6D3D8',
  Maroon: '#8B1A2B',
  Neon: '#D6FF3F',
  'Deep Red': '#8E1325',
  Pink: '#F29BB5',
  Crystal: '#E6F0F5',
  'Ice Blue': '#CFE6F2',
}

/**
 * Themes with an AI-generated concept image (Google Flow) in
 * /public/img/themes/{slug}-{700,1600}.webp. Others fall back to colour cues.
 */
export const THEME_IMAGES = new Set([
  'royal-rajasthani', 'pastel-floral', 'bollywood-glam', 'rustic-vintage', 'south-indian',
  'mughal-elegance', 'beach-destination', 'garden-enchanted', 'minimalist-modern', 'punjabi-traditional',
  'art-deco', 'boho-chic', 'celestial-starry', 'cherry-blossom', 'eco-green', 'forest-fairy', 'golden-jubilee', 'lavender-dreams', 'marigold-magic', 'masquerade-ball', 'monsoon-romance', 'neon-glow', 'palace-heritage', 'rose-gold-blush', 'royal-marwari', 'sangeet-carnival', 'sufi-night', 'tropical-paradise', 'vintage-bollywood', 'white-luxury', 'winter-wonderland',
])
