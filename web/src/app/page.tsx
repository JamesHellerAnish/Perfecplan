/**
 * Homepage — Atelier design, mobile-first (styles in app/atelier.css).
 *
 * People in event photos are deliberately not named (safety). Photos in an
 * `.at-tr` strip swipe on phones and glide on hover on desktop. The banner,
 * Namo, Premiere and wheel sections move with the scroll (ScrollScenes.tsx).
 * Event photos and films are exported by tools/media.py.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
import { ScrollScenes } from '@/components/ScrollScenes'
import { FOUNDER_INSTAGRAM_URL, CALENDLY_URL, EMAIL, INSTAGRAM_URL, PHONE, PHONE_LINK, WHATSAPP_LINK } from '@/lib/config'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

type Pic = { src: string; alt: string }

/** `/img/<dir>/<slug>-700.webp` with its 1600 px sibling. */
const pic = (path: string, alt: string): Pic => ({ src: path, alt })
const srcSet = (src: string) =>
  src.endsWith('-700.webp') ? `${src} 700w, ${src.replace('-700.webp', '-1600.webp')} 1600w` : undefined

function Slides({ pics, caption, sizes, className = '', eager = false }: {
  pics: Pic[]; caption?: string; sizes: string; className?: string; eager?: boolean
}) {
  return (
    <div className={`at-sl ${className}`} tabIndex={pics.length > 1 ? 0 : undefined}>
      <div className="at-tr">
        {pics.map(p => (
          <img key={p.src} src={p.src} srcSet={srcSet(p.src)} sizes={sizes} alt={p.alt} loading={eager ? undefined : 'lazy'} />
        ))}
      </div>
      {caption && <span className="at-cap">{caption}</span>}
    </div>
  )
}

const WA_SEASON = `${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to book my wedding for the 2026-27 season.")}`

/** An event photo from /img/events; `ratio` shows the whole picture, uncropped. */
function Photo({ slug, alt, ratio, sizes = '(min-width: 900px) 700px, 90vw', className }: {
  slug: string; alt: string; ratio?: string; sizes?: string; className?: string
}) {
  return (
    <img
      className={className}
      src={`/img/events/${slug}-700.webp`}
      srcSet={`/img/events/${slug}-700.webp 700w, /img/events/${slug}-1600.webp 1600w`}
      sizes={sizes}
      style={ratio ? { aspectRatio: ratio } : undefined}
      alt={alt}
      loading="lazy"
    />
  )
}

function Film({ name, label, ratio }: { name: string; label: string; ratio: string }) {
  const poster = name.endsWith('-loop') ? name : `${name}-poster`
  return (
    <video data-film muted loop playsInline preload="none" poster={`/img/events/${poster}.webp`} style={{ aspectRatio: ratio }} aria-label={label}>
      <source src={`/assets/home/${name}.mp4`} type="video/mp4" />
    </video>
  )
}

const NB = '(min-width: 900px) 30vw, 50vw'
const PN = '(min-width: 900px) 24vw, 48vw'

/** Photo, alt text, event, line. */
const WHEEL = [
  ['wed-garland', 'A bride in pink holding the garland', 'A winter wedding', 'The varmala walk'],
  ['wed-mandap', 'A mandap draped in marigold orange', 'A winter wedding', 'Mandap on the lawn'],
  ['wed-dance', 'The bride dancing with her family', 'A winter wedding', 'The dance floor'],
  ['haldi-stage', 'A white and yellow haldi stage under trees', 'Haldi', 'Garden stage'],
  ['haldi-family', 'Family in yellow at the haldi', 'Haldi', 'Everyone in yellow'],
  ['mehendi-hands', 'A circle of hands with fresh mehendi', 'Mehendi', 'Hands around the bride'],
  ['gala-arch', 'A floral arch at a wedding entrance', 'A VIP wedding', 'The floral entrance'],
  ['gala-arrival', 'Narendra Modi arriving on the red carpet', 'A VIP wedding', 'Arrival on the red carpet'],
  ['gala-chandelier', 'A chandelier over the dining arches', 'A VIP wedding', 'Dining décor'],
  ['diwali-courtyard', 'Courtyard tables beneath strings of lights', 'Diwali at Max Mueller Bhavan', 'The lit courtyard'],
  ['diwali-tree', 'Colourful lanterns hanging from a large tree', 'Diwali at Max Mueller Bhavan', 'Lanterns in the tree'],
]

const SERVICES = [
  { href: '/services/wedding-planning', title: 'Wedding planning', text: 'Mehendi to reception, planned as one celebration.', pics: [pic('/img/events/wed-stage-700.webp', 'A white sofa on a floral wedding stage'), pic('/img/events/wed-mandap-700.webp', 'A mandap draped in marigold orange')] },
  { href: '/services/sangeet-night', title: 'Sangeet night', text: 'Stage, sound, choreography and a dance floor that fills.', pics: [pic('/img/decor/sangeet-stage-700.webp', 'A lit sangeet stage under chandeliers')] },
  { href: '/services/mehendi-ceremony', title: 'Mehendi', text: 'Colourful tents, artists and an easy afternoon for guests.', pics: [pic('/img/events/mehendi-detail-700.webp', 'Fresh mehendi on hands and feet'), pic('/img/events/mehendi-smile-700.webp', 'The bride laughing at her mehendi')] },
  { href: '/services/haldi-ceremony', title: 'Haldi', text: 'Marigold yellows, fresh flowers and room for the mess.', pics: [pic('/img/events/haldi-stage-700.webp', 'A white and yellow haldi stage under trees'), pic('/img/events/haldi-family-700.webp', 'Family in yellow at the haldi')] },
  { href: '/services/wedding-reception', title: 'Reception', text: 'A tented dinner or a ballroom, with the menu to match.', pics: [pic('/img/events/gala-hall-700.webp', 'A floral walkway under chandeliers'), pic('/img/events/gala-drapes-700.webp', 'Fresh flowers against red and ivory drapes')] },
  { href: '/services/engagement-ceremony', title: 'Engagement', text: 'A ring exchange set, décor and dinner for the families.', pics: [pic('/img/own/gallery-4-700.webp', 'A floral arch entrance'), pic('/img/own/gallery-2-700.webp', 'A green-and-gold stage setup')] },
]

const PLANS = [
  { title: 'Intimate', guests: 'Up to 100 guests', img: '/img/own/crystal-farms-lawn-700.webp', items: ['Venue and décor', 'Catering, veg or non-veg', 'Photography and film', 'DJ and day-of coordination'] },
  { title: 'Grand', guests: '100 to 500 guests', img: '/img/own/gallery-8-700.webp', items: ['Every function, mehendi to reception', 'Premium venue and décor', 'Multi-cuisine catering', 'Guest management and hospitality'] },
  { title: 'Destination', guests: '500+ guests', img: '/img/places/udaipur-city-palace-golden-700.webp', items: ['End-to-end destination planning', 'A theme and décor made for you', 'Baraat, fireworks and grand entry', 'Stays and travel for guests'] },
]

const EXPLORE = [
  { href: '/services', title: 'Services', note: '25 services', text: 'Mehendi, sangeet, haldi, the wedding, birthdays and corporate evenings.', img: '/img/events/wed-mandap-700.webp' },
  { href: '/wedding-planner-in', title: 'Locations', note: '197 areas', text: 'Every part of Delhi NCR, and destination cities across India.', img: '/img/venues/lutyens-700.webp' },
  { href: '/wedding-themes', title: 'Themes', note: '31 themes', text: 'Colours, flowers and décor ideas, from royal Rajasthani to pastel.', img: '/img/decor/mehendi-tents-700.webp' },
  { href: '/venues', title: 'Venues', note: '2 farmhouses', text: 'Jade Garden and Crystal Farms, with pools, lawns and lounges.', img: '/img/own/crystal-farms-lawn-700.webp' },
  { href: '/guides', title: 'Guides', note: '20 guides', text: 'Checklists, muhurat dates and ideas for every function.', img: '/img/own/gallery-4-700.webp' },
  { href: '/cost-guide', title: 'Pricing', note: '15 guides', text: 'What each part of an event costs in Delhi NCR.', img: '/img/events/gala-chandelier-700.webp' },
]

const AREAS = [
  ['south-delhi', 'South Delhi'], ['chattarpur', 'Chattarpur'], ['dwarka', 'Dwarka'], ['punjabi-bagh', 'Punjabi Bagh'],
  ['pitampura', 'Pitampura'], ['aerocity', 'Aerocity'], ['vasant-kunj', 'Vasant Kunj'], ['civil-lines', 'Civil Lines'],
  ['gurgaon', 'Gurgaon'], ['noida', 'Noida'],
]

const FAQ = [
  ['How far in advance should we book?', 'Three to six months for large events and one to two months for smaller ones. For the October to February season, book eight to twelve months ahead.'],
  ['Do you plan destination weddings?', 'Yes. We plan across India, including Jaipur, Udaipur, Goa and Rishikesh, with vendors we already work with there.'],
  ['What do your packages include?', 'Venue, décor, catering, entertainment, photography, guest management, logistics and day-of coordination. Each part can be added or left out.'],
  ['Can you work within our budget?', 'Yes. Tell us the number on the first call and we will plan around it, showing where the money goes.'],
  ['Do you provide catering?', 'Yes. We run multi-cuisine menus with a focus on Indian food, and plan for every dietary need on the guest list.'],
  ['Who will we work with?', 'Our founder takes the first call and stays with your event, with one family team planning and hosting it on the day.'],
]

export default function Home() {
  return (
    <>
      <ScrollScenes />

      {/* Shaadi season banner: a film that settles into a card as you scroll */}
      <section id="season" className="sh" data-scene="pin" aria-labelledby="hero-title">
        <div className="sh-pin">
          <div className="sh-media">
            <picture>
              <source media="(min-aspect-ratio: 1/1)" srcSet="/img/events/season-wide.webp" />
              <img src="/img/events/season-tall.webp" alt="A bride walks in under a flower-edged canopy at a wedding we planned" fetchPriority="high" />
            </picture>
            <video data-film muted loop playsInline preload="none" aria-hidden="true">
              <source media="(min-aspect-ratio: 1/1)" src="/assets/home/season-wide.mp4" type="video/mp4" />
              <source src="/assets/home/season-tall.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="sh-copy">
            <h1 id="hero-title" className="at-h1">Book your shaadi for <span className="nw">2026–27</span></h1>
            <p>Wedding season dates are open across Delhi NCR. Mehendi to reception, planned by one family team.</p>
            <div className="at-actions">
              <a className="at-pill at-pill--light" href="#contact">Book your wedding</a>
              <a className="at-pill at-pill--ghost" href={WA_SEASON} target="_blank" rel="noopener">WhatsApp us</a>
            </div>
          </div>
        </div>
      </section>

      {/* Experience strip (same figures as the original site) */}
      <section className="at-proof" aria-label="Perfecplan in numbers">
        <dl className="at-wrap at-proof-row">
          <div><dt>Years of experience</dt><dd>15+</dd></div>
          <div><dt>Celebrations hosted</dt><dd>500+</dd></div>
          <div><dt>Areas served</dt><dd>197</dd></div>
          <div><dt>Services</dt><dd>25</dd></div>
        </dl>
      </section>

      {/* Namo Book Fest: the full hall pulls back to show the people on stage */}
      <section id="events" aria-labelledby="namo-title">
        <div className="nb" data-scene="pin">
          <div className="nb-pin">
            <div className="nb-grid">
              <Photo slug="namo-podium" alt="Yogi Adityanath speaking at the Namo Book Fest" sizes={NB} className="a" />
              <Photo slug="namo-abe" alt="The former First Lady of Japan speaking at the Abe Memorial Corridor inauguration" sizes={NB} className="b" />
              <Photo slug="namo-hall-wide" alt="An auditorium in Varanasi filled with students" sizes="100vw" className="hall" />
              <Photo slug="namo-present" alt="Guests from India and Japan exchange a gift on stage" sizes={NB} className="c" />
              <Photo slug="vip-modi" alt="Narendra Modi on the LED screen at Rudraksh Convention Centre" sizes={NB} className="d" />
            </div>
            <div className="nb-title">
              <h2 id="namo-title" className="at-h1">Namo Book Fest</h2>
              <p>Rudraksh Convention Centre, Varanasi. October 2026.</p>
            </div>
          </div>
        </div>
        <div className="at-sec st-sec">
          <p className="at-lead at-wrap st-lead">We ran the stage, the guests and the press room.</p>
          <div className="st" data-scene="pass" tabIndex={0} role="group" aria-label="More from the Namo Book Fest">
            <div className="st-track">
              <Photo slug="namo-talk-3" alt="Pragati with a guest at the press wall" ratio="16 / 9" />
              <Photo slug="namo-talk-1" alt="Pragati with a guest from abroad at the press wall" ratio="9 / 16" />
              <Photo slug="namo-talk-2" alt="Pragati in conversation with a guest backstage" ratio="16 / 9" />
              <Film name="namo-band" label="A band performing on stage" ratio="16 / 9" />
              <Photo slug="namo-performer" alt="A singer and a host on stage" ratio="2 / 3" />
              <Photo slug="namo-hands" alt="Students with their hands in the air" ratio="3 / 2" />
              <Photo slug="namo-talk-4" alt="Pragati talking with a young musician" ratio="9 / 16" />
              <Photo slug="namo-team" alt="The festival team together on stage" ratio="3 / 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Premiere Night: a round opening that widens into the stage */}
      <section aria-labelledby="premiere-title">
        <div className="pn" data-scene="pin">
          <div className="pn-pin">
            <div className="pn-stage">
              <picture>
                <source media="(min-aspect-ratio: 1/1)" srcSet="/img/events/prem-stage-1600.webp" />
                <img src="/img/events/prem-stage-loop.webp" alt="The floral stage at Perfecplan's Premiere Night" loading="lazy" />
              </picture>
              <video data-film muted loop playsInline preload="none" aria-hidden="true">
                <source media="(max-aspect-ratio: 1/1)" src="/assets/home/prem-stage-loop.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="pn-title">
              <h2 id="premiere-title" className="at-h1">Premiere Night</h2>
              <p>Our first year, celebrated on 18 December 2026 at Mitron Farms, Chattarpur.</p>
            </div>
          </div>
        </div>
        <div className="pn-more">
          <div className="at-wrap pn-cols" data-scene="pass">
            <div>
              <Photo slug="prem-founder" alt="Pragati speaking on the floral stage" ratio="2 / 3" sizes={PN} />
              <Photo slug="prem-wall" alt="Guests at the photo wall" ratio="3 / 2" sizes={PN} />
            </div>
            <div>
              <Photo slug="prem-cake" alt="Cutting the anniversary cake" ratio="3 / 2" sizes={PN} />
              <Photo slug="prem-singer" alt="A singer with a guitar" ratio="2 / 3" sizes={PN} />
            </div>
            <div>
              <Film name="prem-logo-loop" label="The Perfecplan logo lit on the stage" ratio="2 / 3" />
              <Photo slug="prem-lights" alt="Guests under fairy lights" ratio="3 / 2" sizes={PN} />
            </div>
            <div>
              <Photo slug="prem-garden" alt="Garden tables before the guests arrive" ratio="3 / 2" sizes={PN} />
              <Photo slug="prem-host" alt="The host on stage" ratio="2 / 3" sizes={PN} />
            </div>
          </div>
        </div>
      </section>

      {/* Everything else we hosted lately, on one turning wheel */}
      <section className="wh" data-scene="wheel" style={{ '--n': WHEEL.length } as React.CSSProperties} aria-labelledby="wheel-title">
        <div className="wh-pin">
          <h2 id="wheel-title" className="at-h2">More this season</h2>
          <div className="wh-turn">
            {WHEEL.map(([slug, alt, title, text], i) => (
              <figure key={slug} className={`wh-card${i === 0 ? ' is-on' : ''}`} style={{ '--i': i } as React.CSSProperties}>
                <Photo slug={slug} alt={alt} sizes="(min-width: 900px) 340px, 64vw" />
                <figcaption><strong>{title}</strong>{text}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="at-sec" style={{ paddingTop: 0 }} aria-labelledby="services-title">
        <div className="at-wrap">
          <div className="at-head">
            <h2 id="services-title" className="at-h2">Every function, one team</h2>
            <Link className="at-link" href="/services">All 25 services</Link>
          </div>
          <div className="at-rail">
            {SERVICES.map(s => (
              <Link key={s.href} href={s.href} className="at-card">
                <Slides pics={s.pics} sizes="(min-width: 900px) 30vw, 74vw" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="at-sec at-sec--stone" aria-labelledby="plans-title">
        <div className="at-wrap">
          <div className="at-center" style={{ marginBottom: 36 }}>
            <h2 id="plans-title" className="at-h2">Three ways to plan</h2>
            <p className="at-lead">Sized by guest count. Every part can be added or left out.</p>
          </div>
          <div className="at-plans">
            {PLANS.map(p => (
              <article key={p.title} className="at-plan">
                <img src={p.img} srcSet={srcSet(p.img)} sizes="(min-width: 900px) 30vw, 100vw" alt="" loading="lazy" />
                <div className="at-plan-body">
                  <h3 className="at-h3">{p.title}</h3>
                  <p className="at-guests">{p.guests}</p>
                  <ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul>
                  <a className="at-link" href="#contact">Get a quote</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section id="farmhouse" className="at-sec" style={{ paddingBottom: 8 }} aria-label="Our venues">
        <div className="at-tiles">
          <div className="at-tile">
            <h2 className="at-h3">Jade Garden</h2>
            <p className="at-lead">A poolside farmhouse for evening functions.</p>
            <Link className="at-link" href="/venues/jade-garden">See Jade Garden</Link>
            <Slides
              sizes="(min-width: 900px) 45vw, 90vw"
              caption="Pool, lawn and lights"
              pics={[
                pic('/img/own/jade-garden-pool-night-700.webp', 'Jade Garden pool lit at night'),
                pic('/img/own/jade-garden-exterior-700.webp', 'Jade Garden from the lawn'),
              ]}
            />
          </div>
          <div className="at-tile at-tile--dark">
            <h2 className="at-h3">Crystal Farms</h2>
            <p className="at-lead">Lawn, pool, lounge and rooms in one estate.</p>
            <Link className="at-link" href="/venues/crystal-farms">See Crystal Farms</Link>
            <Slides
              sizes="(min-width: 900px) 45vw, 90vw"
              caption="Pool, lawn, lounge and rooms"
              pics={[
                pic('/img/own/crystal-farms-dusk-700.webp', 'Crystal Farms house at dusk'),
                pic('/img/own/crystal-farms-pool-700.webp', 'Crystal Farms pool'),
                pic('/img/own/crystal-farms-lawn-700.webp', 'Crystal Farms lawn'),
              ]}
            />
          </div>
        </div>
      </section>

      {/* Explore */}
      <section id="explore" className="at-sec" aria-labelledby="explore-title">
        <div className="at-wrap">
          <div className="at-head">
            <h2 id="explore-title" className="at-h2">Plan with us</h2>
          </div>
          <div className="at-explore">
            {EXPLORE.map(e => (
              <Link key={e.href} href={e.href} className="at-ex">
                <img src={e.img} srcSet={srcSet(e.img)} sizes="(min-width: 900px) 520px, 100vw" alt="" loading="lazy" />
                <span className="at-ex-copy">
                  <strong>{e.title}</strong>
                  <span>{e.note}</span>
                  <span className="at-ex-more"><span>{e.text}</span></span>
                </span>
              </Link>
            ))}
          </div>
          <div className="at-areas">
            <span>Popular in Delhi NCR:</span>
            {AREAS.map(([slug, name]) => (
              <Link key={slug} href={`/wedding-planner-in/${slug}`}>{name}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="at-sec at-sec--stone" aria-labelledby="faq-title">
        <div className="at-wrap at-faq">
          <div>
            <h2 id="faq-title" className="at-h2">Questions couples ask</h2>
            <p className="at-lead" style={{ marginTop: 14 }}>Anything else, ask on the first call.</p>
          </div>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="at-sec" aria-labelledby="contact-title">
        <div className="at-wrap">
          <div className="at-center at-founder">
            <img src="/img/own/founder-700.webp" alt="Pragati Sharma, founder of Perfecplan" loading="lazy" />
            <h2 id="contact-title" className="at-h2" style={{ maxWidth: '16ch' }}>
              Start with a <span style={{ whiteSpace: 'nowrap' }}>30-minute</span> call with Pragati
            </h2>
            <p className="at-lead">Bring your date, guest count and budget. Leave with a plan.</p>
            <div className="at-contact-meta">
              <a href={PHONE_LINK}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram @events_perfectplan</a>
              <a href={FOUNDER_INSTAGRAM_URL} target="_blank" rel="noopener">Pragati on Instagram</a>
            </div>
          </div>
          <div className="at-contact" id="calendly">
            <div className="at-contact-col">
              <h3>Choose a time</h3>
              <iframe src={CALENDLY_URL} loading="lazy" title="Book a 30-minute call" />
            </div>
            <div className="at-contact-col">
              <h3>Or send a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
