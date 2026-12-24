/**
 * Photo strip on location pages: banquet looks where we have them (Delhi, and
 * the Gurgaon and Noida pages), otherwise "Around <city>" place photos with the
 * credits that the Wikimedia / Unsplash licences require.
 */
import { PLACE_PHOTOS, type PlacePhoto } from '@/lib/constants/placePhotos'
import { isConcept, photoBase, venueCaption } from '@/lib/constants/venuePhotos'

function details(id: string): PlacePhoto | undefined {
  const caption = venueCaption(id)
  if (caption) return { caption, credit: isConcept(id) ? 'AI-generated concept' : 'Drift & Grow for Perfecplan' }
  return PLACE_PHOTOS[id]
}

export function PlacePhotos({ ids, city }: { ids: string[]; city: string }) {
  const photos = ids.flatMap(id => { const d = details(id); return d ? [{ id, ...d }] : [] })
  if (photos.length === 0) return null
  const label = ids.some(isConcept) ? `Banquet and venue looks for ${city}` : `Around ${city}`

  return (
    <section className="place-photos" aria-label={label}>
      <p className="place-photos-title" data-anim="up">{label}</p>
      <div className={`place-photos-grid place-photos-grid--${photos.length}`} data-anim="stagger">
        {photos.map((p, i) => (
          <figure key={p.id} className="place-photo">
            <img
              src={`${photoBase(p.id)}-700.webp`}
              srcSet={`${photoBase(p.id)}-700.webp 700w, ${photoBase(p.id)}-1600.webp 1600w`}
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
