/**
 * Collapsible "near you" directory: every location, grouped by city, as chips.
 */
import type { ReactNode } from 'react'
import { getLocationGroups, type LocationConfig } from '@/lib/constants/locations'
import { ChipList } from './RelatedLinks'

interface Props {
  title: ReactNode
  intro?: ReactNode
  href: (loc: LocationConfig) => string
}

export function LocationDirectory({ title, intro, href }: Props) {
  return (
    <section className="dir-section">
      <div className="container">
        <div className="dir-head" data-anim="up">
          <h2 className="section-title">{title}</h2>
          {intro && <p className="dir-intro">{intro}</p>}
        </div>
        <div className="dir-groups" data-anim="stagger">
          {getLocationGroups().map(g => (
            <details key={g.name} className="dir-group">
              <summary>
                <span className="dir-group-name">{g.name}</span>
                <span className="dir-group-count">{g.locations.length}</span>
                <i className="fas fa-chevron-down dir-group-chev" aria-hidden="true" />
              </summary>
              <ChipList links={g.locations.map(l => ({ label: l.name, href: href(l) }))} />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
