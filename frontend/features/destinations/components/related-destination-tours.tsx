'use client'

import { RelatedTours } from '@/features/tours/components/related-tours'
import type { Tour } from '@/features/tours/types/tour'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedDestination } from '../lib/destination-localization'
import type { Destination } from '../types/destination'

export function RelatedDestinationTours({
  destination,
  availableTours,
}: {
  destination: Destination
  availableTours: Tour[]
}) {
  const { language, t } = useLanguage()
  const { name } = getLocalizedDestination(destination, language)
  const relatedTours = availableTours
    .filter(
      (tour) =>
        destination.relatedTourSlugs.includes(tour.slug) || tour.destinationSlugs.includes(destination.slug),
    )
    .slice(0, 3)

  return <RelatedTours relatedTours={relatedTours} title={`${t.destinationsPage.toursFeaturing} ${name}`} />
}
