'use client'

import Link from 'next/link'
import { destinations } from '@/features/destinations/data/destinations'
import { useLanguage } from '@/lib/i18n/language'
import { tourCategories } from '../data/tour-categories'
import { getLocalizedTourCategories } from '../lib/tour-localization'
import type { Tour } from '../types/tour'

export function TourContextLinks({ tour }: { tour: Tour }) {
  const { language, t } = useLanguage()
  const relatedDestinations = destinations.filter((destination) =>
    tour.destinationSlugs.includes(destination.slug),
  )
  const relatedCategories = getLocalizedTourCategories(tourCategories, language).filter((category) =>
    tour.categorySlugs.includes(category.slug),
  )

  if (!relatedDestinations.length && !relatedCategories.length) {
    return null
  }

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:px-8">
        {relatedDestinations.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {t.toursPage.relatedDestinations}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {relatedDestinations.map((destination) => (
                <Link
                  key={destination.slug}
                  href={`/destinations/${destination.slug}`}
                  className="flex min-h-11 items-center rounded-full border border-border bg-card px-4 font-sans text-sm text-forest transition-colors hover:border-gold hover:bg-gold hover:text-coffee"
                >
                  {destination.name}
                </Link>
              ))}
            </div>
          </div>
        )}
        {relatedCategories.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              {t.toursPage.relatedTourStyles}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {relatedCategories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/tours/${category.slug}`}
                  className="flex min-h-11 items-center rounded-full border border-border bg-card px-4 font-sans text-sm text-forest transition-colors hover:border-gold hover:bg-gold hover:text-coffee"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
