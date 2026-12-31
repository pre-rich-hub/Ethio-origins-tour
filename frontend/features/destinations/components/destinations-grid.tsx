'use client'

import { useMemo, useState } from 'react'
import { PhotoCard } from '@/components/shared/photo-card'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { destinations } from '../data/destinations'
import { getLocalizedDestinations } from '../lib/destination-localization'
import type { Destination, DestinationCategory } from '../types/destination'

type DestinationFilter = 'all' | DestinationCategory

const destinationFilters: { label: string; value: DestinationFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Historical & Religious', value: 'historical-religious' },
  { label: 'Lakes & Scenic', value: 'lakes-scenic' },
  { label: 'Mountains & Wildlife', value: 'mountains-wildlife' },
  { label: 'Adventure & Geological', value: 'adventure-geological' },
  { label: 'Tribal & Cultural', value: 'tribal-cultural' },
]

export function DestinationsGrid({
  items = destinations,
}: {
  items?: Destination[]
}) {
  const { language, t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState<DestinationFilter>('all')
  const [visibleState, setVisibleState] = useState<{
    filter: DestinationFilter
    count: number
  }>({
    filter: 'all',
    count: 18,
  })
  const localizedItems = useMemo(
    () => getLocalizedDestinations(items, language),
    [items, language],
  )
  const translatedFilters = destinationFilters.map((filter, index) => ({
    ...filter,
    label: t.destinationsPage.filters[index] ?? filter.label,
  }))

  const filteredDestinations = useMemo(() => {
    if (activeFilter === 'all') {
      return localizedItems
    }

    return localizedItems.filter(
      (destination) => destination.category === activeFilter,
    )
  }, [activeFilter, localizedItems])
  const visibleCount =
    visibleState.filter === activeFilter ? visibleState.count : 18
  const visibleDestinations = filteredDestinations.slice(0, visibleCount)
  const hasMoreDestinations = visibleCount < filteredDestinations.length

  return (
    <section className="py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {translatedFilters.map((filter) => {
            const isActive = filter.value === activeFilter

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={isActive}
                className={`border px-4 py-2 font-sans text-[0.66rem] font-bold uppercase tracking-[0.14em] transition-colors sm:text-xs ${
                  isActive
                    ? 'border-forest bg-forest text-cream'
                    : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-forest'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {filteredDestinations.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {visibleDestinations.map((destination, index) => (
              <PhotoCard
                key={destination.slug}
                href={`/destinations/${destination.slug}`}
                onClick={() =>
                  trackSeoEvent('destination_card_clicked', {
                    destinationSlug: destination.slug,
                    ctaLocation: 'destinations_grid',
                  })
                }
                ariaLabel={`${t.destinationsPage.openPage} ${destination.name}`}
                image={destination.image}
                imageAlt={destination.imageAlt}
                badge={destination.duration}
                title={destination.name}
                detail={destination.place}
                description={destination.description}
                delay={index % 3}
              />
            ))}
          </div>
        ) : null}

        {hasMoreDestinations && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() =>
                setVisibleState({
                  filter: activeFilter,
                  count: Math.min(visibleCount + 18, filteredDestinations.length),
                })
              }
              className="inline-flex h-12 w-full max-w-xs items-center justify-center border border-forest px-6 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto sm:max-w-none sm:text-xs sm:tracking-widest"
            >
              Load more destinations
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
