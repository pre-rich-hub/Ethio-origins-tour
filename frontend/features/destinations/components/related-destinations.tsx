'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PhotoCard } from '@/components/shared/photo-card'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedDestinations } from '../lib/destination-localization'
import type { Destination } from '../types/destination'

export function RelatedDestinations({
  relatedDestinations,
}: {
  relatedDestinations: Destination[]
}) {
  const { language, t } = useLanguage()
  const localizedDestinations = getLocalizedDestinations(
    relatedDestinations,
    language,
  )

  return (
    <section className="py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-sans text-xs uppercase tracking-[0.18em] text-gold sm:tracking-luxe">
              {t.destinationsPage.continueExploring}
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-foreground sm:text-4xl md:text-5xl">
              {t.destinationsPage.moreDestinations}
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.16em] text-forest transition-colors hover:text-gold sm:text-xs sm:tracking-widest"
          >
            {t.destinationsPage.allDestinations}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {localizedDestinations.map((item, index) => (
            <PhotoCard
              key={item.slug}
              href={`/destinations/${item.slug}`}
              ariaLabel={`${t.destinationsPage.openPage} ${item.name}`}
              image={item.image}
              imageAlt={item.imageAlt}
              badge={item.duration}
              title={item.name}
              detail={item.place}
              description={item.description}
              delay={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
