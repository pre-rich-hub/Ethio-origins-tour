'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PhotoCard } from '@/components/shared/photo-card'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedTours } from '../lib/tour-localization'
import { getTourPriceLabel } from '../lib/tour-pricing'
import { shortDestination } from '../lib/tour-text'
import type { Tour } from '../types/tour'

/** Tour cards below a tour page or a destination page. */
export function RelatedTours({ relatedTours, title }: { relatedTours: Tour[]; title?: string }) {
  const { language, t } = useLanguage()
  if (!relatedTours.length) return null

  return (
    <section className="bg-stone py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-3xl text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            {title ?? t.toursPage.relatedTitle}
          </h2>
          <Link
            href="/tours"
            className="group inline-flex min-h-11 items-center gap-2 font-sans text-base font-medium text-forest transition-colors hover:text-gold-dark"
          >
            {t.toursPage.viewAllTours}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {getLocalizedTours(relatedTours, language).map((item, index) => (
            <PhotoCard
              key={item.slug}
              href={`/tours/${item.slug}`}
              ariaLabel={`${t.toursPage.openDedicatedPageFor} ${item.title}`}
              image={item.image}
              imageAlt={item.imageAlt}
              badge={item.duration}
              title={item.title}
              detail={shortDestination(item.destination)}
              note={getTourPriceLabel(item, {
                from: t.toursPage.from,
                perPerson: t.toursPage.perPerson,
                requestQuote: t.toursPage.requestQuote,
              })}
              description={item.description}
              delay={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
