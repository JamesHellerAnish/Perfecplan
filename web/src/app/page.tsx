/**
 * Home page — main landing page for Perfecplan.
 */
import Link from 'next/link'
import { SERVICES } from '@/lib/constants/services'
import { ALL_LOCATIONS } from '@/lib/constants/locations'
import { THEMES } from '@/lib/constants/themes'
import { WHATSAPP_LINK, CALENDLY_URL } from '@/lib/config'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="hero-section">
        <div className="hero-bg">
          <video autoPlay muted loop playsInline>
            <source src="/assets/entry-grand-2.mp4" type="video/mp4" />
          </video>
          <div className="hero-dim"></div>
          <div className="hero-floral-overlay"></div>
        </div>
        <div className="hero-body">
          <div className="hero-chip">✦ Delhi NCR&apos;s Premier Wedding Planners ✦</div>
          <h1 className="hero-h1">
            Your Dream Wedding,<br />Crafted to <i>Perfection</i>
          </h1>
          <p className="hero-p">From intimate ceremonies to grand celebrations — we curate every detail of your royal Delhi NCR wedding with heritage, heart & flawless execution.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href={CALENDLY_URL} target="_blank" className="btn-fill">Plan My Wedding</Link>
            <Link href="/services" className="btn-line">View Our Services</Link>
          </div>
        </div>
        <div className="hero-bottom-curve" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', lineHeight: 0 }}>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: 'var(--ivory)' }}>
            <path d="M0,80 C360,140 1080,0 1440,80 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </section>

      {/* Shaadi Season Banner */}
      <section id="banner" className="banner-section">
        <div className="wrap">
          <div className="banner-card banner-card--event">
            <div className="banner-img-wrap">
              <img src="/assets/banner/holi-party.png" alt="Shaadi Season Celebration by Perfecplan" />
              <div className="banner-img-overlay"></div>
            </div>
            <div className="banner-content">
              <div className="banner-deco">💍</div>
              <span className="banner-chip"><i className="fas fa-fire"></i> Shaadi Season is Here!</span>
              <h2>Shaadi Season 2026–27 🎊</h2>
              <p>The most auspicious wedding season is upon us! <strong>Book your dream Delhi NCR wedding</strong> with Perfecplan — from intimate roka ceremonies to grand sangeet nights & royal wedding celebrations. 15+ years of heritage expertise at your service.</p>
              <div className="banner-highlight">
                <i className="fas fa-calendar-check"></i>
                <span><strong>Farmhouse & Banquet Venues Available</strong> — <em>Book early for Oct–Feb peak dates</em></span>
              </div>
              <div className="banner-actions">
                <Link href={CALENDLY_URL} target="_blank" className="btn-fill">Book Your Wedding <i className="fas fa-arrow-right"></i></Link>
                <Link href={`${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to plan my wedding for Shaadi Season 2026-27.")}`} target="_blank" className="btn-line banner-wa-btn">
                  <i className="fab fa-whatsapp"></i> WhatsApp Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services-section sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="label-sm">~ Our Expertise ~</span>
            <h2>Wedding & Event <i>Services</i></h2>
            <p>Your dream wedding, and every celebration that matters, crafted with perfection</p>
          </div>
          <div className="srv-cards">
            {SERVICES.slice(0, 6).map(service => (
              <div key={service.slug} className="srv-card">
                <div className="srv-img">
                  <img src={service.heroImage || "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=350&fit=crop"} alt={service.name} />
                  <div className="srv-badge"><i className={service.icon} /></div>
                </div>
                <div className="srv-body">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link href={`/services/${service.slug}`}>View Details <i className="fas fa-arrow-right"></i></Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/services" className="btn-line" style={{ color: 'var(--brown)', borderColor: 'var(--maroon)' }}>View All {SERVICES.length} Services →</Link>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="internal-links-section sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="label-sm">~ We Serve ~</span>
            <h2>Event Planning Across <i>{ALL_LOCATIONS.length}+ Locations</i></h2>
          </div>
          <div className="internal-links-grid">
            {ALL_LOCATIONS.slice(0, 24).map(loc => (
              <Link key={loc.slug} href={`/wedding-planner-in/${loc.slug}`} className="internal-link-card">
                {loc.isDestination ? `Destination Wedding in ${loc.name}` : `Event Planner in ${loc.name}`}
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/wedding-planner-in" className="btn-line" style={{ color: 'var(--brown)', borderColor: 'var(--maroon)' }}>View All {ALL_LOCATIONS.length} Locations →</Link>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="packages-section sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="label-sm">~ Inspiration ~</span>
            <h2>Wedding <i>Themes & Decor</i></h2>
          </div>
          <div className="pkg-grid">
            {THEMES.slice(0, 3).map(theme => (
              <div key={theme.slug} className="pkg-card">
                <div className="pkg-icon"><i className="fas fa-gem"></i></div>
                <h3>{theme.name}</h3>
                <p className="pkg-guests">Premium Decor</p>
                <p>{theme.description}</p>
                <Link href={`/wedding-themes/${theme.slug}`} className="btn-fill" style={{ marginTop: '20px' }}>Explore Theme</Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/wedding-themes" className="btn-line" style={{ color: 'var(--brown)', borderColor: 'var(--maroon)' }}>View All {THEMES.length} Themes →</Link>
          </div>
        </div>
      </section>

      {/* Calendly */}
      <section id="calendly" className="calendly-section sec">
        <div className="wrap">
          <div className="sec-head">
            <span className="label-sm">~ Schedule ~</span>
            <h2>Book a Free <i>Consultation</i></h2>
            <p>Pick a convenient time for a complimentary 30-minute call</p>
          </div>
          <div className="cal-embed">
            <iframe src={CALENDLY_URL} width="100%" height="700" frameBorder="0" title="Schedule consultation"></iframe>
          </div>
        </div>
      </section>
    </>
  )
}
