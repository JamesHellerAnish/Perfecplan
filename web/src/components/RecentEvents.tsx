/**
 * Homepage "Recent Events" section.
 *
 * People in the photos are deliberately not named (safety). To name someone
 * later, add it to that photo's `caption` below.
 */

type Photo = { slug: string; caption: string; alt: string }

const NAMO_PHOTOS: Photo[] = [
  { slug: 'namo-audience', caption: 'A packed auditorium', alt: 'Audience filling the auditorium at Namo Book Fest' },
  { slug: 'namo-keynote', caption: 'A keynote on India–Japan friendship', alt: 'A guest speaker at a flower-decked podium' },
  { slug: 'namo-anthem', caption: 'Guests on stage for the national anthem', alt: 'Guests standing on stage before the Indian flag' },
  { slug: 'namo-press', caption: 'Conversations at the press wall', alt: 'An interview in front of the Namo Book Fest backdrop' },
  { slug: 'namo-felicitation', caption: 'Felicitations on the main stage', alt: 'A guest being felicitated with a shawl on stage' },
]

const DIWALI_PHOTOS: Photo[] = [
  { slug: 'diwali-lawn', caption: 'Garden seating under fairy lights', alt: 'Lawn seating framed by glowing light spheres' },
  { slug: 'diwali-courtyard', caption: 'A courtyard strung with lights', alt: 'Courtyard tables beneath strings of lights' },
  { slug: 'diwali-buffet', caption: 'Live counters under the canopy', alt: 'Buffet counters under a lit white canopy' },
  { slug: 'diwali-tree', caption: 'Lanterns in the old tree', alt: 'Colourful lanterns hanging from a large tree' },
  { slug: 'diwali-entrance', caption: 'A glowing welcome', alt: 'An entrance lined with warm fairy lights' },
]

function PhotoStrip({ photos }: { photos: Photo[] }) {
  return (
    <div className="event-photos" data-anim="stagger">
      {photos.map((p) => (
        <figure key={p.slug} className="event-photo">
          <img {...img(p.slug)} sizes="(min-width: 900px) 20vw, (min-width: 600px) 33vw, 50vw" alt={p.alt} loading="lazy" />
          <figcaption>{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

const img = (slug: string) => ({
  src: `/img/events/${slug}-700.webp`,
  srcSet: `/img/events/${slug}-700.webp 700w, /img/events/${slug}-1600.webp 1600w`,
})

export function RecentEvents() {
  return (
    <section id="recent-events" className="events-section sec">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="label-sm">~ Recent Events ~</span>
          <h2>
            {'Where We’ve '}
            <i>Been Lately</i>
          </h2>
          <p>A few highlights from celebrations we were part of this season.</p>
        </div>

        <article className="event-feature reveal" data-anim="zoom">
          <div className="event-media">
            <video autoPlay muted loop playsInline preload="none" poster="/img/events/namo-chanting-1600.webp" aria-label="Students chanting at Namo Book Fest">
              <source src="/assets/events/namo-chanting.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="event-body">
            <span className="event-chip">
              <i className="fas fa-calendar-alt" aria-hidden="true"></i>
              {' October 2026 · Varanasi'}
            </span>
            <h3>Namo Book Fest</h3>
            <p className="event-venue">
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
              {' Rudraksh International Convention Centre, Varanasi'}
            </p>
            <p>
              A festival of books, ideas and young voices in the heart of Kashi. Students filled the hall, guests from
              India and Japan took the stage, and the conversations carried on long after the sessions ended.
            </p>
            <ul className="event-points">
              <li><i className="fas fa-om" aria-hidden="true"></i> Vedic chanting by students to open the day</li>
              <li><i className="fas fa-handshake" aria-hidden="true"></i> A session celebrating India–Japan friendship</li>
              <li><i className="fas fa-book-open" aria-hidden="true"></i> Book launches, author meets and press interviews</li>
            </ul>
          </div>
        </article>

        <PhotoStrip photos={NAMO_PHOTOS} />

        <article className="event-feature event-feature--compact reveal">
          <div className="event-media event-media--portrait">
            <video autoPlay muted loop playsInline preload="none" poster="/img/events/diwali-poster.webp" aria-label="Walking up the fairy-lit path at Max Mueller Bhavan">
              <source src="/assets/events/diwali-walkthrough.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="event-body">
            <span className="event-chip">
              <i className="fas fa-calendar-alt" aria-hidden="true"></i>
              {' Diwali 2026 · New Delhi'}
            </span>
            <h3>Diwali Celebration</h3>
            <p className="event-venue">
              <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
              {' Max Mueller Bhavan, New Delhi'}
            </p>
            <p>
              An evening of light in the gardens of Max Mueller Bhavan. Pathways glowed with fairy lights, lanterns
              swayed in the trees, and guests gathered over dinner on the lawn to celebrate the festival of lights.
            </p>
            <ul className="event-points">
              <li><i className="fas fa-lightbulb" aria-hidden="true"></i> Fairy-lit pathways, trees and light spheres</li>
              <li><i className="fas fa-utensils" aria-hidden="true"></i> Live food counters under a lit canopy</li>
              <li><i className="fas fa-camera" aria-hidden="true"></i> A selfie mirror booth for guests</li>
            </ul>
          </div>
        </article>

        <PhotoStrip photos={DIWALI_PHOTOS} />
      </div>
    </section>
  )
}
