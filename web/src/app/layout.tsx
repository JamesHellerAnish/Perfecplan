import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { Design3Client } from "@/components/Design3Client";
import { SITE_NAME, SITE_URL, PHONE, PHONE_LINK, EMAIL, INSTAGRAM_URL, WHATSAPP_LINK } from "@/lib/config";
import Link from "next/link";
import "./globals.css";
import "./atelier.css";

/* Atelier type: a high-contrast Didone for headings, a geometric sans for text. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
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

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/wedding-themes", label: "Themes" },
  { href: "/venues", label: "Venues" },
  { href: "/wedding-planner-in", label: "Locations" },
  { href: "/guides", label: "Guides" },
  { href: "/cost-guide", label: "Pricing" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable}`}>
      <head>
        {/* Font Awesome stays until the inner-page templates move to inline icons. */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <OrganizationJsonLd />
      </head>
      <body>
        <div id="scroll-progress" aria-hidden="true" />
        <header className="at-nav" id="site-nav">
          <div className="at-nav-in">
            <Link href="/" className="at-mark" aria-label="Perfecplan home">
              <img src="/assets/logo/perfecplan-mark.webp" alt="Perfecplan by Pragati" width="342" height="292" />
            </Link>
            <ul className="at-links" id="nav-menu">
              {NAV.map(n => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
              <li className="at-links-cta"><Link href="/#contact">Book a call</Link></li>
            </ul>
            <Link href="/#contact" className="at-pill at-pill--fill at-nav-cta">Book a call</Link>
            <button className="at-menu-btn" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
              <span className="at-menu-open">Menu</span><span className="at-menu-close">Close</span>
            </button>
          </div>
        </header>

        <main>{children}</main>

        <footer className="at-footer">
          <div className="at-wrap at-footer-grid">
            <div className="at-footer-about">
              <Link href="/" className="at-mark at-mark--light" aria-label="Perfecplan home">
                <img src="/assets/logo/perfecplan-mark.webp" alt="Perfecplan by Pragati" width="342" height="292" />
              </Link>
              <p>Weddings and cultural events across Delhi NCR, planned and hosted by one family team.</p>
              <Link href={INSTAGRAM_URL} target="_blank" className="at-footer-ig">Instagram @events_perfectplan</Link>
            </div>
            <nav aria-label="Services">
              <h2>Services</h2>
              <Link href="/services/wedding-planning">Wedding planning</Link>
              <Link href="/services/sangeet-night">Sangeet night</Link>
              <Link href="/services/destination-wedding">Destination weddings</Link>
              <Link href="/services/corporate-event">Corporate events</Link>
              <Link href="/services/birthday-party">Birthday parties</Link>
            </nav>
            <nav aria-label="Explore">
              <h2>Explore</h2>
              <Link href="/services">All services</Link>
              <Link href="/wedding-planner-in">All locations</Link>
              <Link href="/wedding-themes">Wedding themes</Link>
              <Link href="/guides">Planning guides</Link>
              <Link href="/cost-guide">Cost guides</Link>
            </nav>
            <div>
              <h2>Contact</h2>
              <Link href={PHONE_LINK}>{PHONE}</Link>
              <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>
              <Link href={WA_ENQUIRY_LINK} target="_blank">WhatsApp</Link>
              <p>Delhi NCR, India</p>
            </div>
          </div>
          <div className="at-wrap at-footer-base">
            <p>© {new Date().getFullYear()} Perfecplan. All rights reserved.</p>
          </div>
        </footer>

        {/* Phone quick-contact bar (same three actions as the original site) */}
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

        {/* Floating WhatsApp */}
        <Link href={WA_ENQUIRY_LINK} className="wa-btn" id="waBtn" target="_blank" aria-label="WhatsApp">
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
