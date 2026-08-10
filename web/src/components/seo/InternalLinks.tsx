/**
 * Internal links grid — shows related pages for SEO interlinking.
 */
import Link from 'next/link'

interface InternalLink {
  label: string
  href: string
}

export function InternalLinks({ title, links }: { title: string; links: InternalLink[] }) {
  if (links.length === 0) return null

  return (
    <section className="internal-links-section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <div className="internal-links-grid">
          {links.map(link => (
            <Link key={link.href} href={link.href} className="internal-link-card">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
