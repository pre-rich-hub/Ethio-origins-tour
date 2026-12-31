'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PhotoCard } from '@/components/shared/photo-card'
import { useLanguage } from '@/lib/i18n/language'
import { trackSeoEvent } from '@/lib/analytics/events'
import {
  getLocalizedTourCategory,
  getLocalizedTours,
} from '../lib/tour-localization'
import { getTourPriceLabel } from '../lib/tour-pricing'
import type { TourCategory } from '../data/tour-categories'
import type { Tour } from '../types/tour'

export function TourCategoryTours({
  category,
  categoryTours,
}: {
  category: TourCategory
  categoryTours: Tour[]
}) {
  const { language, t } = useLanguage()
  const localizedCategory = getLocalizedTourCategory(category, language)
  const localizedTours = getLocalizedTours(categoryTours, language)
  const isEmpty = localizedTours.length === 0

  return (
    <section className="py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-sans text-xs uppercase tracking-luxe text-gold">
              {t.toursPage.relatedPackages}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
              {t.toursPage.planPrefix} {localizedCategory.name}
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-widest text-forest transition-colors hover:text-gold"
          >
            {t.toursPage.requestCustomTour}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {isEmpty ? (
          <div className="border border-border bg-card p-8 md:p-10">
            <h3 className="font-serif text-3xl font-medium text-foreground">
              New journeys are being prepared.
            </h3>
            <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed text-muted-foreground">
              This category is available for planning context, but no matching
              tour packages are currently published. Explore all tours or ask
              the team to design a private itinerary around this interest.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tours"
                className="inline-flex h-12 items-center justify-center bg-forest px-5 font-sans text-xs font-bold uppercase tracking-widest text-cream transition-colors hover:bg-coffee"
              >
                View All Tours
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center border border-forest px-5 font-sans text-xs font-bold uppercase tracking-widest text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                Request a Custom Tour
              </Link>
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {localizedTours.map((tour, index) => (
            <PhotoCard
              key={tour.slug}
              href={`/tours/${tour.slug}`}
              onClick={() =>
                trackSeoEvent('tour_card_clicked', {
                  tourSlug: tour.slug,
                  categorySlug: category.slug,
                  ctaLocation: 'tour_category_grid',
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
        )}
      </div>
    </section>
  )
}
