/**
 * Shared hero for every inner page: optional place-photo backdrop, breadcrumbs,
 * chip, title, lead line and the animated stats row.
 */
import type { ReactNode } from 'react'

interface Props {
  chip: ReactNode
  title: ReactNode
  lead?: ReactNode
  /** rendered before the chip (usually <Breadcrumbs/>) */
  breadcrumbs?: ReactNode
  /** place photo id (see constants/placePhotos) used as a dimmed backdrop */
  photo?: string
  /** animated stats row under the lead, e.g. HERITAGE_STATS */
  stats?: Stat[]
  children?: ReactNode
}

export function PageHero({ chip, title, lead, breadcrumbs, photo, stats, children }: Props) {
  return (
    <section className={photo ? 'page-hero page-hero--photo' : 'page-hero'}>
      {photo && (
        <img
          className="page-hero-photo"
          src={`/img/places/${photo}-1600.webp`}
          srcSet={`/img/places/${photo}-700.webp 700w, /img/places/${photo}-1600.webp 1600w`}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
        />
      )}
      <div className="page-hero-orbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="container">
        {breadcrumbs}
        <div className="hero-chip" data-anim="up">{chip}</div>
        <h1 data-anim="up">{title}</h1>
        {lead && <p className="page-hero-lead" data-anim="up">{lead}</p>}
        {stats && <StatsRow stats={stats} />}
        {children}
      </div>
      <svg className="page-hero-curve" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C480,80 960,0 1440,40 L1440,60 L0,60 Z" fill="currentColor" />
      </svg>
    </section>
  )
}

export interface Stat {
  label: string
  /** numeric string, counted up on scroll */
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
    <dl className="stats-row" data-anim="stagger">
      {stats.map(s => (
        <div key={s.label} className="stat-item">
          <dt className="stat-label">{s.label}</dt>
          <dd className="stat-num"><span data-count={s.value}>{s.value}</span>{s.suffix}</dd>
        </div>
      ))}
    </dl>
  )
}
