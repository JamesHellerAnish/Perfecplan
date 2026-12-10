/**
 * Icon highlight grid and numbered process steps used inside .content-section.
 */
import type { ReactNode } from 'react'

export interface Highlight {
  icon: string
  title: string
  text: string
}

export function Highlights({ title, items }: { title: ReactNode; items: Highlight[] }) {
  return (
    <div className="highlights">
      <h3 className="highlights-title" data-anim="up">{title}</h3>
      <ul className="highlights-grid" data-anim="stagger">
        {items.map(h => (
          <li key={h.title} className="highlight">
            <span className="highlight-ico" aria-hidden="true"><i className={h.icon} /></span>
            <span className="highlight-body">
              <strong>{h.title}</strong>
              <span>{h.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Steps({ title, items }: { title: ReactNode; items: { title: string; text: string }[] }) {
  return (
    <div className="steps">
      <h3 className="highlights-title" data-anim="up">{title}</h3>
      <ol className="steps-list" data-anim="stagger">
        {items.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-num" aria-hidden="true">{i + 1}</span>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
