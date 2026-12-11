/**
 * Homepage — Atelier design, mobile-first (styles in app/atelier.css).
 *
 * People in event photos are deliberately not named (safety). Photos in an
 * `.at-tr` strip swipe on phones and glide on hover on desktop.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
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

const WA_SEASON = `${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to plan a wedding this season.")}`
const WA_PREMIERE = `${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to attend the Premiere Night on 18 December.")}`

const SERVICES = [
  { href: '/services/wedding-planning', title: 'Wedding planning', text: 'Mehendi to reception, planned as one celebration.', pics: [pic('/img/own/gallery-5-700.webp', 'Chandelier and floral stage décor'), pic('/img/own/gallery-3-700.webp', 'Crystal chandelier and blossoms')] },
  { href: '/services/sangeet-night', title: 'Sangeet night', text: 'Stage, sound, choreography and a dance floor that fills.', pics: [pic('/img/decor/sangeet-stage-700.webp', 'A lit sangeet stage under chandeliers')] },
  { href: '/services/mehendi-ceremony', title: 'Mehendi', text: 'Colourful tents, artists and an easy afternoon for guests.', pics: [pic('/img/decor/mehendi-tents-700.webp', 'Colourful outdoor tents set for a mehendi')] },
  { href: '/services/haldi-ceremony', title: 'Haldi', text: 'Marigold yellows, fresh flowers and room for the mess.', pics: [pic('/img/decor/haldi-drapes-700.webp', 'Yellow and orange drapes at an outdoor haldi')] },
  { href: '/services/wedding-reception', title: 'Reception', text: 'A tented dinner or a ballroom, with the menu to match.', pics: [pic('/img/own/gallery-8-700.webp', 'A tented dining setup with chandeliers'), pic('/img/own/gallery-7-700.webp', 'A floral buffet setup')] },
  { href: '/services/engagement-ceremony', title: 'Engagement', text: 'A ring exchange set, décor and dinner for the families.', pics: [pic('/img/own/gallery-4-700.webp', 'A floral arch entrance'), pic('/img/own/gallery-2-700.webp', 'A green-and-gold stage setup')] },
]

const PLANS = [
  { title: 'Intimate', guests: 'Up to 100 guests', img: '/img/own/crystal-farms-lawn-700.webp', items: ['Venue and décor', 'Catering, veg or non-veg', 'Photography and film', 'DJ and day-of coordination'] },
  { title: 'Grand', guests: '100 to 500 guests', img: '/img/own/gallery-8-700.webp', items: ['Every function, mehendi to reception', 'Premium venue and décor', 'Multi-cuisine catering', 'Guest management and hospitality'] },
  { title: 'Destination', guests: '500+ guests', img: '/img/places/udaipur-city-palace-golden-700.webp', items: ['End-to-end destination planning', 'A theme and décor made for you', 'Baraat, fireworks and grand entry', 'Stays and travel for guests'] },
]

const EXPLORE = [
  { href: '/services', title: 'Services', note: '25 services', img: '/img/own/gallery-5-700.webp' },
  { href: '/wedding-planner-in', title: 'Locations', note: '197 areas', img: '/img/places/udaipur-city-palace-700.webp' },
  { href: '/wedding-themes', title: 'Themes', note: '31 themes', img: '/img/decor/mehendi-tents-700.webp' },
  { href: '/venues', title: 'Venues', note: 'Two farmhouses', img: '/img/own/crystal-farms-lawn-700.webp' },
  { href: '/guides', title: 'Guides', note: '20 guides', img: '/img/own/gallery-4-700.webp' },
  { href: '/cost-guide', title: 'Pricing', note: '15 cost guides', img: '/img/own/gallery-8-700.webp' },
]

const AREAS = [
  ['south-delhi', 'South Delhi'], ['gurgaon', 'Gurgaon'], ['noida', 'Noida'], ['dwarka', 'Dwarka'],
  ['faridabad', 'Faridabad'], ['jaipur', 'Jaipur'], ['udaipur', 'Udaipur'], ['goa', 'Goa'],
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
      {/* Hero */}
      <section className="at-hero" aria-labelledby="hero-title">
        <div className="at-wrap at-center">
          <h1 id="hero-title" className="at-h1">Celebrations, beautifully run</h1>
          <p className="at-lead">Weddings and cultural events across Delhi NCR, planned and hosted by one family team.</p>
          <div className="at-actions">
            <a className="at-pill at-pill--fill" href="#contact">Plan your event</a>
            <a className="at-pill at-pill--line" href="#season">See the season</a>
          </div>
          <div className="at-hero-collage">
            {[
              ['vip-modi', 'Narendra Modi on the LED screen at Rudraksh Convention Centre', 'modi'],
              ['vip-yogi', 'Yogi Adityanath speaking at the Namo Book Fest', 'yogi'],
              ['vip-japan', 'The First Lady of Japan at the Abe Memorial Corridor inauguration', 'japan'],
              ['namo-guest-2', 'Pragati in conversation with a guest backstage', 'g2'],
              ['namo-guest-3', 'Pragati with a guest at the press wall', 'g3'],
              ['namo-guest-1', 'Pragati with a guest from abroad at the press wall', 'g1'],
            ].map(([slug, alt, cls], i) => (
              <img
                key={slug}
                className={cls}
                src={`/img/events/${slug}-700.webp`}
                srcSet={`/img/events/${slug}-700.webp 700w, /img/events/${slug}-1600.webp 1600w`}
                sizes="(min-width: 900px) 35vw, 50vw"
                alt={alt}
                fetchPriority={i < 2 ? 'high' : undefined}
              />
            ))}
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

      {/* Wedding season + upcoming event */}
      <section id="season" className="at-sec" aria-labelledby="season-title">
        <div className="at-wrap at-banner">
          <article className="at-season">
            <div className="at-collage">
              <video className="tall" autoPlay muted loop playsInline preload="metadata" poster="/img/events/broll-arch.webp" aria-label="A floral entrance arch lit at night">
                <source src="/assets/home/broll-arch.mp4" type="video/mp4" />
              </video>
              <img src="/img/own/gallery-5-700.webp" alt="Chandelier and floral stage décor" loading="lazy" />
              <img src="/img/own/gallery-3-700.webp" alt="Crystal chandelier and blossoms" loading="lazy" />
              <video className="wide" autoPlay muted loop playsInline preload="metadata" poster="/img/events/broll-mandap.webp" aria-label="A wedding mandap dressed in flowers">
                <source src="/assets/home/broll-mandap.mp4" type="video/mp4" />
              </video>
              <img src="/img/own/gallery-4-700.webp" alt="A floral arch entrance" loading="lazy" />
              <video className="dwide" autoPlay muted loop playsInline preload="metadata" poster="/img/events/broll-lights.webp" aria-label="Fairy lights over a wedding lawn">
                <source src="/assets/home/broll-lights.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="at-season-copy">
              <h2 id="season-title" className="at-h2">Shaadi season 2026–27</h2>
              <p>The wedding season is here. Roka, mehendi, sangeet, the wedding and the reception, planned as one celebration across Delhi NCR.</p>
              <p className="at-note"><span><b>Farmhouse and banquet dates are open.</b> October to February fills first, so book early.</span></p>
              <div className="at-actions">
                <a className="at-pill at-pill--light" href="#contact">Book your wedding</a>
                <a className="at-pill at-pill--ghost" href={WA_SEASON} target="_blank" rel="noopener">WhatsApp us</a>
              </div>
            </div>
          </article>

          <article className="at-premiere" aria-labelledby="premiere-title">
            <img
              src="/img/events/premiere-poster-1100.webp"
              srcSet="/img/events/premiere-poster-700.webp 700w, /img/events/premiere-poster-1100.webp 1100w"
              sizes="(min-width: 900px) 420px, 100vw"
              alt="Poster for Perfecplan's one-year brand launch, Premiere Night, Friday 18 December 2026 at Mitron Farms and Resorts"
              loading="lazy"
            />
            <div className="at-premiere-copy">
              <p className="at-when">Coming up on Friday 18 December</p>
              <h2 id="premiere-title" className="at-h3">Premiere Night</h2>
              <p className="at-lead">One year of Perfecplan, celebrated with our brand launch: a vintage Bollywood evening.</p>
              <dl>
                <div><dt>When</dt><dd>Friday 18 December 2026, from 7:30 pm</dd></div>
                <div><dt>Where</dt><dd>Mitron Farms &amp; Resorts, Farm No. 5, Mandi Road, Chattarpur, New Delhi 110047</dd></div>
                <div><dt>Theme</dt><dd>A vintage Bollywood evening</dd></div>
              </dl>
              <div className="at-actions">
                <a className="at-pill at-pill--fill" href={WA_PREMIERE} target="_blank" rel="noopener">Ask about the evening</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Recent events */}
      <section id="events" className="at-sec at-sec--stone" aria-labelledby="diwali-title">
        <div className="at-wrap at-center">
          <h2 id="diwali-title" className="at-h2">Diwali at Max Mueller Bhavan</h2>
          <p className="at-lead">New Delhi, 2026. Lamps across the lawn, a courtyard lounge and a long buffet.</p>
          <div className="at-row3">
            <Slides
              sizes="(min-width: 900px) 42vw, 80vw"
              caption="Courtyard lounge and buffet"
              pics={[
                pic('/img/events/diwali-courtyard-700.webp', 'Courtyard tables beneath strings of lights'),
                pic('/img/events/diwali-buffet-700.webp', 'Buffet counters under a lit white canopy'),
                pic('/img/events/diwali-lawn-700.webp', 'Lawn seating framed by glowing light spheres'),
              ]}
            />
            <div className="at-sl">
              <div className="at-tr">
                <video autoPlay muted loop playsInline preload="none" poster="/img/events/diwali-poster.webp" aria-label="Walking up the fairy-lit path at Max Mueller Bhavan">
                  <source src="/assets/events/diwali-walkthrough.mp4" type="video/mp4" />
                </video>
              </div>
              <span className="at-cap">Walk-through</span>
            </div>
            <Slides
              sizes="(min-width: 900px) 28vw, 80vw"
              caption="Lanterns and the entrance"
              pics={[
                pic('/img/events/diwali-tree-700.webp', 'Colourful lanterns hanging from a large tree'),
                pic('/img/events/diwali-entrance-700.webp', 'An entrance lined with warm fairy lights'),
              ]}
            />
          </div>
        </div>
      </section>

      <section className="at-sec" aria-labelledby="namo-title">
        <div className="at-wrap at-center">
          <h2 id="namo-title" className="at-h2">Namo Book Fest</h2>
          <p className="at-lead">Varanasi, October 2026. Books, ideas and young voices, with guests from India and Japan on stage.</p>
          <div className="at-collage at-collage--page">
            <video className="tall" autoPlay muted loop playsInline preload="metadata" poster="/img/events/namo-chanting-700.webp" aria-label="Students opening the day with Vedic chanting">
              <source src="/assets/events/namo-chanting.mp4" type="video/mp4" />
            </video>
            <img src="/img/events/namo-audience-700.webp" alt="Audience filling the auditorium" loading="lazy" />
            <img src="/img/events/namo-anthem-700.webp" alt="Guests standing on stage before the Indian flag" loading="lazy" />
            <video className="wide" autoPlay muted loop playsInline preload="metadata" poster="/img/events/namo-hall-poster.webp" aria-label="A packed auditorium of students">
              <source src="/assets/home/namo-hall.mp4" type="video/mp4" />
            </video>
            <video autoPlay muted loop playsInline preload="metadata" poster="/img/events/namo-rangoli-poster.webp" aria-label="Red carpet and flower rangoli at the entrance">
              <source src="/assets/home/namo-rangoli.mp4" type="video/mp4" />
            </video>
            <video className="dwide" autoPlay muted loop playsInline preload="metadata" poster="/img/events/namo-stall-poster.webp" aria-label="Students reading at a book stall">
              <source src="/assets/home/namo-stall.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="at-namo-guests">
            {[
              ['namo-guest-1', 'Pragati with a guest from abroad at the press wall', '9 / 16'],
              ['namo-guest-2', 'Pragati in conversation with a guest backstage', '16 / 9'],
              ['namo-guest-3', 'Pragati with a guest at the press wall', '16 / 9'],
            ].map(([slug, alt, ratio]) => (
              <figure key={slug} className="at-sl" style={{ aspectRatio: ratio, '--g': ratio === '9 / 16' ? 0.5625 : 1.7778 } as React.CSSProperties}>
                <img src={`/img/events/${slug}-700.webp`} srcSet={`/img/events/${slug}-700.webp 700w, /img/events/${slug}-1600.webp 1600w`} sizes="(min-width: 900px) 30vw, 80vw" alt={alt} loading="lazy" />
              </figure>
            ))}
          </div>
          <dl className="at-spec">
            <div><dt>Venue</dt><dd>Rudraksh Convention Centre</dd></div>
            <div><dt>City</dt><dd>Varanasi</dd></div>
            <div><dt>We ran</dt><dd>Stage, guests, press</dd></div>
          </dl>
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
                <img src={e.img} alt="" loading="lazy" />
                <strong>{e.title}</strong>
                <span>{e.note}</span>
              </Link>
            ))}
          </div>
          <div className="at-areas">
            <span>Popular areas:</span>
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
