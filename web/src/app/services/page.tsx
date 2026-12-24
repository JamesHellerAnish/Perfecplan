/**
 * /services — Services index page.
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/config'
import { SERVICES } from '@/lib/constants/services'
import { photoBase, servicePhoto } from '@/lib/constants/venuePhotos'
import { PageHero } from '@/components/seo/PageHero'

export const metadata: Metadata = {
  title: 'Wedding & Event Planning Services — Perfecplan',
  description: 'Explore all wedding and event planning services by Perfecplan — weddings, birthdays, corporate events, destination weddings, and more in Delhi NCR.',
  alternates: { canonical: `${SITE_URL}/services` },
}

export default function ServicesIndex() {
  return (
    <>
      <PageHero
        chip="Our services"
        title={<>Wedding &amp; Event <em>Services</em></>}
        lead="From dream weddings to milestone celebrations — every service we plan across Delhi NCR."
      />

      <section className="hub-section">
        <div className="container">
          <div className="hub-grid" data-anim="stagger">
            {SERVICES.map(service => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="hub-card">
                <img className="hub-card-pic" src={`${photoBase(servicePhoto(service.slug))}-700.webp`} alt="" loading="lazy" />
                <h2>{service.name}</h2>
                <p>{service.description}</p>
                <span className="hub-card-go" aria-hidden="true">Explore <i className="fas fa-arrow-right" /></span>
              </Link>
            ))}
          </div>
          <p className="at-pic-note">Pictures are from our own events or are AI-generated concepts.</p>
        </div>
      </section>
    </>
  )
}
