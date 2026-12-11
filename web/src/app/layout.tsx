import type { Metadata } from "next";
import { DM_Serif_Display, Outfit } from "next/font/google";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { Design3Client } from "@/components/Design3Client";
import { SITE_NAME, SITE_URL, PHONE, PHONE_LINK, EMAIL, INSTAGRAM_URL, WHATSAPP_LINK } from "@/lib/config";
import Link from "next/link";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Delhi NCR's Premier Wedding & Event Planners`,
    template: `%s | ${SITE_NAME}`,
  },
  description: "Perfecplan — Delhi NCR's premier wedding event management company. From intimate ceremonies to grand celebrations, we curate your dream shaadi with 15+ years of heritage expertise.",
  keywords: [
    "wedding planner Delhi NCR",
    "event management Delhi",
    "wedding planner near me",
    "shaadi planner Delhi",
    "best wedding planner Delhi",
    "event organiser Delhi NCR",
    "birthday party planner Delhi",
    "corporate event management",
    "Perfecplan",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const WA_ENQUIRY_LINK = `${WHATSAPP_LINK}?text=${encodeURIComponent("Hi Perfecplan! I'd like to inquire about event planning.")}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${outfit.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <OrganizationJsonLd />
        {/* Hide .reveal content before paint; Design3Client sets __pfMotion and
            animates it in. If that never happens, drop the class after load so
            nothing stays invisible. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');window.addEventListener('load',function(){setTimeout(function(){if(!window.__pfMotion)document.documentElement.classList.remove('js')},2500)})",
          }}
        />
      </head>
      <body>
        <div id="scroll-progress" aria-hidden="true" />

        {/* Preloader */}
        <div id="preloader">
          <div className="loader-wrap">
            <div className="loader-petals">
              <div className="petal p1" />
              <div className="petal p2" />
              <div className="petal p3" />
              <div className="petal p4" />
              <div className="petal p5" />
            </div>
            <p className="loader-name">Perfecplan</p>
          </div>
        </div>

        {/* Navigation */}
        <nav id="navbar">
          <div className="nav-inner">
            <Link href="/" className="logo">
              <img src="/assets/logo/perfecplan_logo.jpeg" alt="Perfecplan" className="logo-img" />
            </Link>
            <ul className="menu" id="menu">
              <li><Link href="/" className="menu-link">Home</Link></li>
              <li><Link href="/services" className="menu-link">Services</Link></li>
              <li><Link href="/wedding-planner-in" className="menu-link">Locations</Link></li>
              <li><Link href="/wedding-themes" className="menu-link">Themes</Link></li>
              <li><Link href="/venues" className="menu-link">Venues</Link></li>
              <li><Link href="/guides" className="menu-link">Guides</Link></li>
              <li><Link href="/cost-guide" className="menu-link">Pricing</Link></li>
              <li><Link href="/#contact" className="menu-link menu-cta">Book a Call ✦</Link></li>
            </ul>
            <button className="burger" id="burger" aria-label="Toggle menu" aria-expanded="false" aria-controls="menu">
              <span /><span /><span />
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="site-footer">
          <div className="wrap">
            <div className="ft-top">
              <div className="ft-about">
                <div className="logo">
                  <Link href="/">
                    <img src="/assets/logo/perfecplan_logo.jpeg" alt="Perfecplan" className="logo-img footer-logo-img" />
                  </Link>
                </div>
                <p>We Plan Your Vision. Premium event planning for those who expect the extraordinary.</p>
                <div className="ft-social">
                  <Link href={INSTAGRAM_URL} target="_blank" aria-label="Instagram">
                    <i className="fab fa-instagram" />
                  </Link>
                </div>
              </div>
              <div className="ft-links">
                <h4>Services</h4>
                <Link href="/services/wedding-planning">Wedding Planning</Link>
                <Link href="/services/birthday-party">Birthday Parties</Link>
                <Link href="/services/corporate-event">Corporate Events</Link>
                <Link href="/services/sangeet-night">Sangeet Night</Link>
                <Link href="/services/destination-wedding">Destination Wedding</Link>
              </div>
              <div className="ft-links">
                <h4>Explore</h4>
                <Link href="/services">All Services</Link>
                <Link href="/wedding-planner-in">All Locations</Link>
                <Link href="/wedding-themes">Wedding Themes</Link>
                <Link href="/guides">Planning Guides</Link>
                <Link href="/cost-guide">Cost Guides</Link>
              </div>
              <div className="ft-links">
                <h4>Popular Locations</h4>
                <Link href="/wedding-planner-in/south-delhi">South Delhi</Link>
                <Link href="/wedding-planner-in/gurgaon">Gurgaon</Link>
                <Link href="/wedding-planner-in/noida">Noida</Link>
                <Link href="/wedding-planner-in/jaipur">Jaipur</Link>
                <Link href="/wedding-planner-in/udaipur">Udaipur</Link>
              </div>
              <div className="ft-links">
                <h4>Contact</h4>
                <p><i className="fas fa-map-marker-alt" /> Delhi NCR, India</p>
                <p><i className="fas fa-phone-alt" /> <Link href={PHONE_LINK}>{PHONE}</Link></p>
                <p><i className="fas fa-envelope" /> <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></p>
              </div>
            </div>
            <div className="ft-bottom">
              <p>© {new Date().getFullYear()} Perfecplan. All rights reserved. | Made with <i className="fas fa-heart" /> in India</p>
            </div>
          </div>
        </footer>

        {/* Mobile quick-contact bar */}
        <nav className="m-bar" aria-label="Quick contact">
          <Link href={PHONE_LINK} className="m-bar-btn">
            <i className="fas fa-phone-alt" aria-hidden="true" /> Call
          </Link>
          <Link href={WA_ENQUIRY_LINK} className="m-bar-btn m-bar-btn--wa" target="_blank">
            <i className="fab fa-whatsapp" aria-hidden="true" /> WhatsApp
          </Link>
          <Link href="/#contact" className="m-bar-btn m-bar-btn--cta">
            <i className="fas fa-paper-plane" aria-hidden="true" /> Enquire
          </Link>
        </nav>

        {/* WhatsApp Float */}
        <Link
          href={WA_ENQUIRY_LINK}
          className="wa-btn"
          id="waBtn"
          target="_blank"
          aria-label="WhatsApp"
        >
          <i className="fab fa-whatsapp" />
        </Link>

        {/* Back to top */}
        <button id="btt" className="btt-btn" aria-label="Back to top">
          <i className="fas fa-arrow-up" />
        </button>

        <Design3Client />
      </body>
    </html>
  );
}
