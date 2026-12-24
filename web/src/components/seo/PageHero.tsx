/**
 * Shared hero for every inner page (Atelier): breadcrumbs, a short kicker line,
 * title, lead, an optional place photo and a row of facts.
 */
import type { ReactNode } from 'react'
import { isConcept, photoBase } from '@/lib/constants/venuePhotos'

interface Props {
  chip: ReactNode
  title: ReactNode
  lead?: ReactNode
  /** rendered before the chip (usually <Breadcrumbs/>) */
  breadcrumbs?: ReactNode
  /** photo id (constants/venuePhotos or placePhotos), shown under the lead */
  photo?: string
  /** facts row under the photo, e.g. HERITAGE_STATS */
  stats?: Stat[]
  children?: ReactNode
}

export function PageHero({ chip, title, lead, breadcrumbs, photo, stats, children }: Props) {
  return (
    <section className="page-hero at-phero">
      <div className="container">
        {breadcrumbs}
        <p className="at-phero-kicker">{chip}</p>
        <h1>{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
        {children}
        {photo && (
          <figure className="at-phero-fig">
            <img
              className="at-phero-photo"
              src={`${photoBase(photo)}-1600.webp`}
              srcSet={`${photoBase(photo)}-700.webp 700w, ${photoBase(photo)}-1600.webp 1600w`}
              sizes="(min-width: 900px) 90vw, 100vw"
              alt=""
              fetchPriority="high"
            />
            {isConcept(photo) && <figcaption>AI-generated concept of the setting, not a specific venue</figcaption>}
          </figure>
        )}
        {stats && <StatsRow stats={stats} />}
      </div>
    </section>
  )
}

export interface Stat {
  label: string
  /** numeric string */
  value: string
  /** printed after the number, e.g. "+" or " ★" */
  suffix?: string
}

/** Service × location and location pages */
export const HERITAGE_STATS: Stat[] = [
  { label: 'Years heritage', value: '15', suffix: '+' },
  { label: 'Events curated', value: '500', suffix: '+' },
  { label: 'Client rating', value: '4.9', suffix: ' ★' },
]

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="stats-row at-spec">
      {stats.map(s => (
        <div key={s.label} className="stat-item">
          <dt className="stat-label">{s.label}</dt>
          <dd className="stat-num"><span data-count={s.value}>{s.value}</span>{s.suffix}</dd>
        </div>
      ))}
    </dl>
  )
}
