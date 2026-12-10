/**
 * "Around <city>" photo strip on location pages, with the photo credits that
 * the Wikimedia / Unsplash licences require.
 */
import { PLACE_PHOTOS } from '@/lib/constants/placePhotos'

export function PlacePhotos({ ids, city }: { ids: string[]; city: string }) {
  const photos = ids.map(id => ({ id, ...PLACE_PHOTOS[id] })).filter(p => p.caption)
  if (photos.length === 0) return null
  const label = `Around ${city}`

  return (
    <section className="place-photos" aria-label={label}>
      <p className="place-photos-title" data-anim="up">{label}</p>
      <div className={`place-photos-grid place-photos-grid--${photos.length}`} data-anim="stagger">
        {photos.map((p, i) => (
          <figure key={p.id} className="place-photo">
            <img
              src={`/img/places/${p.id}-700.webp`}
              srcSet={`/img/places/${p.id}-700.webp 700w, /img/places/${p.id}-1600.webp 1600w`}
              sizes={i === 0 ? '(min-width: 900px) 560px, 86vw' : '(min-width: 900px) 280px, 86vw'}
              alt={p.caption}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              {p.caption}
              <small>
                Photo:{' '}
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer license">{p.credit}</a>
                ) : (
                  p.credit
                )}
              </small>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
