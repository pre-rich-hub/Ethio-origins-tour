'use client'

import { PhotoCard } from '@/components/shared/photo-card'
import { useLanguage } from '@/lib/i18n/language'
import { trackSeoEvent } from '@/lib/analytics/events'
import { tours } from '../data/tours'
import { getLocalizedTours } from '../lib/tour-localization'
import { getTourPriceLabel } from '../lib/tour-pricing'
import type { Tour } from '../types/tour'

export function ToursGrid({ items = tours }: { items?: Tour[] }) {
  const { language, t } = useLanguage()
  const localizedTours = getLocalizedTours(items, language)

  return (
    <section className="py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {localizedTours.map((tour, index) => (
            <PhotoCard
              key={tour.slug}
              href={`/tours/${tour.slug}`}
              onClick={() =>
                trackSeoEvent('tour_card_clicked', {
                  tourSlug: tour.slug,
                  ctaLocation: 'tours_grid',
                })
              }
              ariaLabel={`${t.toursPage.openDedicatedPageFor} ${tour.title}`}
              image={tour.image}
              imageAlt={tour.imageAlt}
              badge={tour.duration}
              title={tour.title}
              detail={tour.destination}
              note={getTourPriceLabel(tour, {
                from: t.toursPage.from,
                perPerson: t.toursPage.perPerson,
                requestQuote: t.toursPage.requestQuote,
              })}
              description={tour.description}
              delay={index % 3}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
