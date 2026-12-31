'use client'

import { DetailHero } from '@/components/detail/detail-hero'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedTour } from '../lib/tour-localization'
import type { Tour } from '../types/tour'

export function TourDetailHero({ tour }: { tour: Tour }) {
  const { language, t } = useLanguage()
  const localizedTour = getLocalizedTour(tour, language)

  return (
    <DetailHero
      image={localizedTour.image}
      imageAlt={localizedTour.imageAlt}
      breadcrumbs={[
        { label: t.toursPage.breadcrumbsHome, href: '/' },
        { label: t.toursPage.breadcrumbsTours, href: '/tours' },
        { label: localizedTour.title, href: `/tours/${tour.slug}` },
      ]}
      eyebrow={`${localizedTour.duration} ${t.toursPage.privateJourney}`}
      title={localizedTour.title}
    />
  )
}
