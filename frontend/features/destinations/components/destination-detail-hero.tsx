'use client'

import { DetailHero } from '@/components/detail/detail-hero'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedDestination } from '../lib/destination-localization'
import type { Destination } from '../types/destination'

export function DestinationDetailHero({ destination }: { destination: Destination }) {
  const { language, t } = useLanguage()
  const localizedDestination = getLocalizedDestination(destination, language)

  return (
    <DetailHero
      image={localizedDestination.image}
      imageAlt={localizedDestination.imageAlt}
      breadcrumbs={[
        { label: t.destinationsPage.breadcrumbsHome, href: '/' },
        { label: t.destinationsPage.breadcrumbsDestinations, href: '/destinations' },
        { label: localizedDestination.name, href: `/destinations/${destination.slug}` },
      ]}
      eyebrow={localizedDestination.region}
      title={localizedDestination.name}
    />
  )
}
