/**
 * Visual colour cues for wedding themes: a banded "mood strip" built from the
 * theme palette, and a swatch grid that names each colour with its hex value.
 */
import { COLOR_HEX } from '@/lib/constants/themes'

const hex = (name: string) => COLOR_HEX[name] ?? '#C9A96E'

/** Horizontal bands, first colour widest — reads as the theme's dominant tone. */
export function MoodStrip({ colors, className = '' }: { colors: string[]; className?: string }) {
  return (
    <div className={`mood-strip ${className}`.trim()} aria-hidden="true">
      {colors.map((c, i) => (
        <span key={c} style={{ background: hex(c), flexGrow: i === 0 ? 2 : 1 }} />
      ))}
    </div>
  )
}

/** Small colour dot + name, for tags on theme cards. */
export function ColorTag({ name }: { name: string }) {
  return (
    <span className="tag tag--color">
      <span className="tag-dot" style={{ background: hex(name) }} aria-hidden="true" />
      {name}
    </span>
  )
}

/** Large swatches with the colour name and hex code. */
export function SwatchGrid({ colors }: { colors: string[] }) {
  return (
    <ul className="swatch-grid" aria-label={`Colour palette: ${colors.join(', ')}`}>
      {colors.map(c => (
        <li key={c} className="swatch-card">
          <span className="swatch-chip" style={{ background: hex(c) }} aria-hidden="true" />
          <strong>{c}</strong>
          <code>{hex(c)}</code>
        </li>
      ))}
    </ul>
  )
}

/** Concept image for a theme, shown whole (4:3) so nothing is cropped. */
export function ThemeImage({ slug, name, sizes, eager = false }: { slug: string; name: string; sizes: string; eager?: boolean }) {
  return (
    <img
      className="theme-img"
      src={`/img/themes/${slug}-700.webp`}
      srcSet={`/img/themes/${slug}-700.webp 700w, /img/themes/${slug}-1600.webp 1600w`}
      sizes={sizes}
      alt={`${name} decor concept`}
      width={700}
      height={525}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}
