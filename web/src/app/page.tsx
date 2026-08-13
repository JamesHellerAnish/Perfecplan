/**
 * Home page — full design3 section set, ported to the App Router.
 *
 * Section order matches design3/index.html:
 *   #hero · #banner · #about · #services · #packages · #gallery · #team ·
 *   #farmhouse · #faq · #calendly · #contact
 *
 * Skipped from the source: #estimator (display:none in design3) and #reviews
 * (commented out). The locations/themes blocks are additions — they feed the
 * internal link mesh that the ~5,157 programmatic SEO pages depend on.
 *
 * `.reveal` is animated on scroll by components/Design3Client.tsx.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
import { SERVICES } from '@/lib/constants/services'
import { ALL_LOCATIONS } from '@/lib/constants/locations'
import { THEMES } from '@/lib/constants/themes'
import {
  WHATSAPP_LINK,
  CALENDLY_URL,
  INSTAGRAM_URL,
  PHONE,
  PHONE_LINK,
  EMAIL,
} from '@/lib/config'
// ISR: refresh prerendered HTML in the background once a day. generateStaticParams
// still returns the full set, so every page stays prerendered on the CDN.
export const revalidate = 86400

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const FOUNDER_INSTAGRAM =
  'https://www.instagram.com/pragatiisharma999_?igsh=MTcyZjU2anAwMHczMw=='

const GALLERY_IMAGES = [
  'decor-1.png',
  'decor-2.png',
  'decor-3.png',
  'decor-4.png',
  'decor-5.jpeg',
  'decor-6.jpeg',
  'decor-7.jpeg',
  'decor-8.jpeg',
]

const FAQS = [
  {
    q: 'How far in advance should I book?',
    a: '3-6 months for large events, 1-2 months for smaller ones. For peak wedding season (Oct-Feb), book 8-12 months ahead.',
  },
  {
    q: 'Do you handle destination events?',
    a: 'Absolutely! We plan events across India — Jaipur, Udaipur, Goa, Rishikesh and more with our trusted vendor network.',
  },
  {
    q: "What's included in your packages?",
    a: 'Venue selection, decor, catering, entertainment, photography, guest management, logistics, and day-of coordination — all customizable.',
  },
  {
    q: 'Can you work within my budget?',
    a: 'Yes! We create extraordinary events at every budget. We discuss openly and maximize impact within your comfort zone.',
  },
  {
    q: 'Do you provide catering services?',
    a: 'Yes, we are curators and caterers with multi-cuisine menus. We specialize in Indian cuisine and accommodate all dietary needs.',
  },
  {
    q: 'What makes Perfecplan different?',
    a: '2nd-generation expertise, deeply personal touch, premium vendor network, and a passion for Indian celebrations that sets us apart.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="hero-section">
        <div className="hero-bg">
          <video autoPlay muted loop playsInline>
            <source src="/assets/entry-grand-2.mp4" type="video/mp4" />
          </video>
          <div className="hero-dim" />
          <div className="hero-floral-overlay" />
        </div>
        <div className="hero-body">
          <div className="hero-chip reveal">✦ Delhi NCR&apos;s Premier Wedding Planners ✦</div>
          <h1 className="hero-h1 reveal">
            Your Dream Wedding,<br />Crafted to <i>Perfection</i>
          </h1>
          <p className="hero-p reveal">
            From intimate ceremonies to grand celebrations — we curate every detail of your royal
            Delhi NCR wedding with heritage, heart &amp; flawless execution.
          </p>
          <div className="hero-btns reveal">
            <Link href="#contact" className="btn-fill" id="heroBookBtn">Plan My Wedding</Link>
            <Link href="#gallery" className="btn-line">View Our Work</Link>
          </div>
        </div>
        <div className="hero-bottom-curve">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,80 C360,140 1080,0 1440,80 L1440,120 L0,120 Z" fill="currentColor" />
          </svg>
        </div>
      </section>

      {/* Shaadi Season Banner */}
      <section id="banner" className="banner-section">
        <div className="wrap">
          <div className="banner-card banner-card--event">
            <div className="banner-img-wrap">
              <img src="/assets/banner/holi-party.png" alt="Shaadi Season Celebration by Perfecplan" />
              <div className="banner-img-overlay" />
            </div>
            <div className="banner-content">
              <div className="banner-deco">💍</div>
              <span className="banner-chip"><i className="fas fa-fire" /> Shaadi Season is Here!</span>
              <h2>Shaadi Season 2026–27 🎊</h2>
              <p>
                The most auspicious wedding season is upon us!{' '}
                <strong>Book your dream Delhi NCR wedding</strong> with Perfecplan — from intimate
                roka ceremonies to grand sangeet nights &amp; royal wedding celebrations. 15+ years
                of heritage expertise at your service.
              </p>
              <div className="banner-highlight">
                <i className="fas fa-calendar-check" />
                <span>
                  <strong>Farmhouse &amp; Banquet Venues Available</strong> —{' '}
                  <em>Book early for Oct–Feb peak dates</em>
                </span>
              </div>
              <div className="banner-actions">
                <Link href="#contact" className="btn-fill">
                  Book Your Wedding <i className="fas fa-arrow-right" />
                </Link>
                <Link
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to plan my wedding for Shaadi Season 2026-27.")}`}
                  className="btn-line banner-wa-btn"
                  target="_blank"
                >
                  <i className="fab fa-whatsapp" /> WhatsApp Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about-section sec">
        <div className="wrap">
          <div className="about-flex">
            <div className="about-photos reveal">
              <div className="photo-main">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=550&h=700&fit=crop"
                  alt="Perfecplan event"
                />
              </div>
              <div className="photo-accent">
                <img
                  src="https://images.unsplash.com/photo-1478146059778-26028b07395a?w=300&h=380&fit=crop"
                  alt="Event detail"
                />
              </div>
              <div className="photo-badge">
                <strong>15+</strong>
                <span>Years of Legacy</span>
              </div>
            </div>
            <div className="about-copy reveal">
              <span className="label-sm">~ About Us ~</span>
              <h2>Delhi NCR&apos;s Most Trusted <i>Wedding Planners</i></h2>
              <p>
                Founded by Pragati Sharma, a 2nd-generation event curator with deep roots in hosting
                Indian-style celebrations, Perfecplan is Delhi NCR&apos;s go-to wedding event
                management company. We blend the warmth of tradition with modern luxury — from grand
                sangeet nights and mehendi ceremonies to royal wedding receptions. Every celebration
                reflects our dedication, attention to detail, and a legacy of creating moments that
                families cherish forever.
              </p>
              <div className="about-pills">
                <span><i className="fas fa-ring" /> Wedding Specialists</span>
                <span><i className="fas fa-heart" /> Heartfelt Service</span>
                <span><i className="fas fa-star" /> Flawless Execution</span>
                <span><i className="fas fa-handshake" /> 15+ Years Legacy</span>
              </div>
              <Link href="#services" className="btn-fill">Explore Services</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services-section sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ Our Expertise ~</span>
            <h2>Wedding &amp; Event <i>Services</i></h2>
            <p>Your dream wedding, and every celebration that matters, crafted with perfection</p>
          </div>
          <div className="srv-cards">
            {SERVICES.slice(0, 6).map(service => (
              <div key={service.slug} className="srv-card reveal" id={`srv-${service.slug}`}>
                <div className="srv-img">
                  <img
                    src={service.heroImage || 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=350&fit=crop'}
                    alt={service.name}
                  />
                  <div className="srv-badge"><i className={service.icon} /></div>
                </div>
                <div className="srv-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link href={`/services/${service.slug}`}>
                    View Details <i className="fas fa-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/services" className="btn-line" style={{ color: 'var(--brown)', borderColor: 'var(--maroon)' }}>
              View All {SERVICES.length} Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Wedding Packages */}
      <section id="packages" className="packages-section">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ Wedding Packages ~</span>
            <h2>Choose Your <i>Wedding Style</i></h2>
            <p>Tailored packages for every vision and budget</p>
          </div>
          <div className="pkg-grid">
            <div className="pkg-card reveal">
              <div className="pkg-icon"><i className="fas fa-heart" /></div>
              <h3>Intimate Wedding</h3>
              <p className="pkg-guests">Up to 100 guests</p>
              <ul className="pkg-features">
                <li><i className="fas fa-check" /> Venue selection &amp; décor</li>
                <li><i className="fas fa-check" /> Catering (Veg / Non-Veg)</li>
                <li><i className="fas fa-check" /> Photography &amp; videography</li>
                <li><i className="fas fa-check" /> DJ &amp; entertainment</li>
                <li><i className="fas fa-check" /> Day-of coordination</li>
              </ul>
              <Link href="#contact" className="btn-fill">Get Quote</Link>
            </div>
            <div className="pkg-card featured reveal">
              <span className="pkg-badge">Most Popular</span>
              <div className="pkg-icon"><i className="fas fa-crown" /></div>
              <h3>Grand Wedding</h3>
              <p className="pkg-guests">100 – 500 guests</p>
              <ul className="pkg-features">
                <li><i className="fas fa-check" /> Full wedding planning (Mehendi to Reception)</li>
                <li><i className="fas fa-check" /> Premium venue &amp; luxury décor</li>
                <li><i className="fas fa-check" /> Multi-cuisine catering</li>
                <li><i className="fas fa-check" /> Celebrity DJ &amp; live performers</li>
                <li><i className="fas fa-check" /> Photography, drone &amp; cinematic film</li>
                <li><i className="fas fa-check" /> Guest management &amp; hospitality</li>
              </ul>
              <Link href="#contact" className="btn-fill">Get Quote</Link>
            </div>
            <div className="pkg-card reveal">
              <div className="pkg-icon"><i className="fas fa-gem" /></div>
              <h3>Royal Wedding</h3>
              <p className="pkg-guests">500+ guests</p>
              <ul className="pkg-features">
                <li><i className="fas fa-check" /> End-to-end destination wedding</li>
                <li><i className="fas fa-check" /> Bespoke theme &amp; couture décor</li>
                <li><i className="fas fa-check" /> Celebrity artist performance</li>
                <li><i className="fas fa-check" /> Baraat, fireworks &amp; grand entry</li>
                <li><i className="fas fa-check" /> Luxury accommodation coordination</li>
                <li><i className="fas fa-check" /> Dedicated on-ground team</li>
              </ul>
              <Link href="#contact" className="btn-fill">Get Quote</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Portfolio */}
      <section id="gallery" className="gallery-section sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ Our Portfolio ~</span>
            <h2>Event <i>Gallery</i></h2>
          </div>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map(file => (
              <div key={file} className="g-item reveal">
                <img src={`/assets/gallery/${file}`} alt="Event Decor" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team — Founder Only */}
      <section id="team" className="team-section sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ The Visionary ~</span>
            <h2>Meet The <i>Founder</i></h2>
          </div>
          <div className="founder-showcase">
            <div className="founder-card reveal" id="tm-founder">
              <div className="founder-photo">
                <img src="/assets/founder/pragati-sharma.jpeg" alt="Pragati Sharma — Founder & Lead Curator" />
                <div className="founder-social">
                  <Link href={FOUNDER_INSTAGRAM} target="_blank" aria-label="Instagram">
                    <i className="fab fa-instagram" />
                  </Link>
                </div>
              </div>
              <div className="founder-info">
                <h3>Pragati Sharma</h3>
                <span className="founder-role">Founder &amp; Lead Curator</span>
                <p>
                  With deep expertise in hosting celebration-style parties and events, Pragati is
                  also a model and an aspiring actress. Yet her true passion and unwavering focus
                  remains on curating unforgettable event experiences.
                </p>
                <Link href={FOUNDER_INSTAGRAM} target="_blank" className="founder-ig-link">
                  <i className="fab fa-instagram" /> Follow on Instagram
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Associated Venues — Multi-Farmhouse */}
      <section id="farmhouse" className="farmhouse-section sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ Exclusive Venues ~</span>
            <h2>Our Associated <i>Venues</i></h2>
            <p>Handpicked luxury farmhouses for your dream celebrations in Delhi NCR</p>
          </div>

          <div className="venue-tabs reveal">
            <button className="venue-tab-btn active" data-venue="jade-garden">
              <i className="fas fa-leaf" /> Jade Garden
            </button>
            <button className="venue-tab-btn" data-venue="crystal-farms">
              <i className="fas fa-gem" /> Crystal Farms
            </button>
          </div>

          {/* Venue 1: Jade Garden */}
          <div className="venue-panel active" id="venue-jade-garden">
            <div className="fh-showcase">
              <div className="fh-hero reveal">
                <img src="/assets/farmhouse/photo-3.jpeg" alt="Jade Garden — Poolside Night View" />
                <div className="fh-hero-overlay">
                  <span className="fh-tag">Featured Venue</span>
                  <h3>Jade Garden</h3>
                  <p><i className="fas fa-map-marker-alt" /> Delhi NCR, India</p>
                </div>
              </div>
              <div className="fh-grid reveal">
                <div className="fh-grid-item">
                  <img src="/assets/farmhouse/photo-1.jpeg" alt="Jade Garden — Exterior & Pool" />
                  <div className="fh-grid-label">Poolside &amp; Exterior</div>
                </div>
                <div className="fh-grid-item">
                  <img src="/assets/farmhouse/photo-2.jpeg" alt="Jade Garden — Grand Staircase" />
                  <div className="fh-grid-label">Grand Staircase</div>
                </div>
                <div className="fh-grid-item">
                  <img src="/assets/farmhouse/photo-4.jpeg" alt="Jade Garden — Lounge Interior" />
                  <div className="fh-grid-label">Luxury Lounge</div>
                </div>
              </div>
              <div className="fh-info-bar reveal">
                <div className="fh-amenities">
                  <span><i className="fas fa-swimming-pool" /> Pool</span>
                  <span><i className="fas fa-couch" /> Lounge</span>
                  <span><i className="fas fa-tree" /> Garden</span>
                  <span><i className="fas fa-parking" /> Parking</span>
                  <span><i className="fas fa-music" /> DJ Setup</span>
                </div>
                <div className="fh-actions">
                  <Link href="https://share.google/MWBMm5aTvBN6uk7K6" target="_blank" className="btn-line fh-map-btn">
                    <i className="fas fa-map-marker-alt" /> View on Map
                  </Link>
                  <Link href="#contact" className="btn-fill">Inquire Now</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Venue 2: Crystal Farms */}
          <div className="venue-panel" id="venue-crystal-farms">
            <div className="fh-showcase">
              <div className="fh-hero reveal">
                <img
                  src="/assets/farmhouse/farmhouse_crystal_farms/2_V7_A0170_DUSK_48763000dd.webp"
                  alt="Crystal Farms — Farmhouse Exterior at Dusk"
                />
                <div className="fh-hero-overlay">
                  <span className="fh-tag">New Venue</span>
                  <h3>Crystal Farms</h3>
                  <p><i className="fas fa-map-marker-alt" /> Delhi NCR, India</p>
                </div>
              </div>
              <div className="fh-grid reveal">
                <div className="fh-grid-item">
                  <img
                    src="/assets/farmhouse/farmhouse_crystal_farms/1_H7_A8804_663ae85725.webp"
                    alt="Crystal Farms — Poolside & Lawn View"
                  />
                  <div className="fh-grid-label">Poolside &amp; Lawn</div>
                </div>
                <div className="fh-grid-item">
                  <img
                    src="/assets/farmhouse/farmhouse_crystal_farms/BAR_and_LIVING_AREA_12_163b6c65fc.webp"
                    alt="Crystal Farms — Grand Living Area"
                  />
                  <div className="fh-grid-label">Grand Living Area</div>
                </div>
                <div className="fh-grid-item">
                  <img
                    src="/assets/farmhouse/farmhouse_crystal_farms/BAR_and_LIVING_AREA_2_9a280a970a.webp"
                    alt="Crystal Farms — Premium Bar"
                  />
                  <div className="fh-grid-label">Premium Bar</div>
                </div>
              </div>
              <div className="fh-info-bar reveal">
                <div className="fh-amenities">
                  <span><i className="fas fa-swimming-pool" /> Pool</span>
                  <span><i className="fas fa-glass-cheers" /> Bar &amp; Lounge</span>
                  <span><i className="fas fa-bed" /> Luxury Rooms</span>
                  <span><i className="fas fa-seedling" /> Garden Lawn</span>
                  <span><i className="fas fa-concierge-bell" /> Catering Staff</span>
                  <span><i className="fas fa-snowflake" /> AC Interiors</span>
                </div>
                <div className="fh-actions">
                  <Link href="#contact" className="btn-fill">Inquire Now</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations — feeds the SEO internal link mesh */}
      <section className="internal-links-section">
        <div className="container">
          <h2 className="section-title">
            Event Planning Across <em>{ALL_LOCATIONS.length}+ Locations</em>
          </h2>
          <div className="internal-links-grid">
            {ALL_LOCATIONS.slice(0, 24).map(loc => (
              <Link key={loc.slug} href={`/wedding-planner-in/${loc.slug}`} className="internal-link-card">
                {loc.isDestination
                  ? `Destination Wedding in ${loc.name}`
                  : `Event Planner in ${loc.name}`}
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/wedding-planner-in" className="btn btn-outline">
              View All {ALL_LOCATIONS.length} Locations →
            </Link>
          </div>
        </div>
      </section>

      {/* Themes — feeds the SEO internal link mesh */}
      <section className="content-section">
        <div className="container">
          <h2 className="section-title">Wedding <em>Themes &amp; Decor</em></h2>
          <div className="card-grid">
            {THEMES.slice(0, 3).map(theme => (
              <div key={theme.slug} className="card">
                <div className="card-icon"><i className="fas fa-gem" /></div>
                <h3>{theme.name}</h3>
                <p>{theme.description}</p>
                <div style={{ marginTop: 'auto', paddingTop: 20 }}>
                  <Link href={`/wedding-themes/${theme.slug}`} className="btn btn-primary">
                    Explore Theme
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/wedding-themes" className="btn btn-outline">
              View All {THEMES.length} Themes →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="faq-section sec">
        <div className="wrap">
          <div className="faq-grid">
            <div className="faq-intro reveal">
              <span className="label-sm">~ FAQ ~</span>
              <h2>Common <i>Questions</i></h2>
              <p>Everything you need to know before planning your dream event with us.</p>
              <div className="faq-deco">🌺</div>
            </div>
            <div className="faq-list reveal">
              {FAQS.map((faq, i) => (
                <div className="faq-item" id={`fq${i + 1}`} key={faq.q}>
                  <button className="faq-q">
                    <span>{faq.q}</span>
                    <i className="fas fa-chevron-down" />
                  </button>
                  <div className="faq-a">
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Calendly */}
      <section id="calendly" className="calendly-section sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="label-sm">~ Schedule ~</span>
            <h2>Book a Free <i>Consultation</i></h2>
            <p>Pick a convenient time for a complimentary 30-minute call</p>
          </div>
          <div className="cal-embed reveal">
            <iframe src={CALENDLY_URL} width="100%" height="700" frameBorder="0" title="Schedule consultation" />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section sec">
        <div className="wrap">
          <div className="contact-layout">
            <div className="contact-info reveal">
              <span className="label-sm">~ Contact ~</span>
              <h2>Let&apos;s Create Something <i>Beautiful</i></h2>
              <p>Reach out and let&apos;s start planning your perfect event.</p>
              <div className="c-details">
                <div className="c-row">
                  <div className="c-ico"><i className="fas fa-envelope" /></div>
                  <div><small>Email</small><Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></div>
                </div>
                <div className="c-row">
                  <div className="c-ico"><i className="fas fa-phone-alt" /></div>
                  <div><small>Phone</small><Link href={PHONE_LINK}>{PHONE}</Link></div>
                </div>
                <div className="c-row">
                  <div className="c-ico"><i className="fas fa-map-marker-alt" /></div>
                  <div><small>Location</small><p>Delhi NCR, India</p></div>
                </div>
                <div className="c-row">
                  <div className="c-ico"><i className="fab fa-instagram" /></div>
                  <div>
                    <small>Instagram</small>
                    <Link href={INSTAGRAM_URL} target="_blank">@perfecplan.events</Link>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
