/**
 * "Keep exploring" block — groups of chip links that feed the internal link
 * mesh between the programmatic SEO pages.
 */
import Link from 'next/link'

export interface RelatedGroup {
  title: string
  links: { label: string; href: string }[]
  more?: { label: string; href: string }
}

export function RelatedLinks({ groups, heading = 'Keep exploring' }: { groups: RelatedGroup[]; heading?: string }) {
  const shown = groups.filter(g => g.links.length > 0)
  if (shown.length === 0) return null

  return (
    <section className="related-section">
      <div className="container">
        <h2 className="related-heading" data-anim="up">{heading}</h2>
        <div className={`related-grid related-grid--${shown.length}`}>
          {shown.map(g => (
            <nav key={g.title} className="related-group" aria-label={g.title} data-anim="up">
              <h3>{g.title}</h3>
              <ChipList links={g.links} />
              {g.more && (
                <Link href={g.more.href} className="related-more">
                  {g.more.label} <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
              )}
            </nav>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ChipList({ links, className = 'chip-list' }: { links: { label: string; href: string }[]; className?: string }) {
  return (
    <ul className={className}>
      {links.map(l => (
        <li key={l.href}>
          <Link href={l.href} className="chip">{l.label}</Link>
        </li>
      ))}
    </ul>
  )
}
