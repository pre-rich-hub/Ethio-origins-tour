'use client'

import { Clock, Info, MapPin, Plane, Users } from 'lucide-react'
import { DayTimeline } from '@/components/detail/day-timeline'
import { DetailCard } from '@/components/detail/detail-card'
import { DetailHeading, DetailLayout } from '@/components/detail/detail-layout'
import { HighlightsCard, ServiceList } from '@/components/detail/detail-lists'
import { PhotoMosaic } from '@/components/detail/photo-mosaic'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedTour } from '../lib/tour-localization'
import { formatUsdPrice, getTourStartingPrice } from '../lib/tour-pricing'
import { shortDestination, textParagraphs } from '../lib/tour-text'
import type { Tour } from '../types/tour'

export function TourDetailContent({ tour, gallery }: { tour: Tour; gallery: string[] }) {
  const { language, t } = useLanguage()
  const text = t.toursPage
  const localizedTour = getLocalizedTour(tour, language)
  const startingPrice = getTourStartingPrice(tour)
  const arrivalInfo =
    'arrivalInfo' in localizedTour && Array.isArray(localizedTour.arrivalInfo) ? localizedTour.arrivalInfo : []
  const importantNote =
    'importantNote' in localizedTour && typeof localizedTour.importantNote === 'string'
      ? localizedTour.importantNote
      : undefined
  const enquiry = `${localizedTour.title} (${localizedTour.duration})`
  const contactHref = `/contact?tour=${encodeURIComponent(enquiry)}`

  return (
    <>
      <DetailLayout
        intro={
          <>
            <div id="overview" className="space-y-5">
              {textParagraphs(localizedTour.intro).map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'max-w-[62ch] font-serif text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed'
                      : 'max-w-[70ch] font-sans text-base font-light leading-relaxed text-muted-foreground md:text-lg'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <HighlightsCard title={text.highlights} items={localizedTour.moments} />
          </>
        }
        card={
          <DetailCard
            label={startingPrice ? text.from : undefined}
            title={startingPrice ? formatUsdPrice(startingPrice) : text.priceOnRequest}
            note={startingPrice ? `${text.perPerson}. ${text.priceVariesNote}` : text.quoteNote}
            facts={[
              { icon: Clock, label: text.duration, value: localizedTour.duration },
              { icon: MapPin, label: text.region, value: shortDestination(localizedTour.destination) },
              { icon: Users, label: text.style, value: text.privateGroup },
            ]}
            action={{
              label: text.bookThisTour,
              href: contactHref,
              onClick: () =>
                trackSeoEvent('tour_inquiry_clicked', { tourSlug: tour.slug, ctaLocation: 'tour_detail_card' }),
            }}
            whatsApp={{ label: text.askWhatsApp, message: `Hello Ethio Origins Tour, I am interested in: ${enquiry}` }}
            footnote={text.cardFootnote}
          />
        }
      >
        {arrivalInfo.length > 0 ? (
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="flex items-center gap-3 font-serif text-2xl font-medium text-foreground">
              <Plane className="size-5 text-gold-dark" aria-hidden="true" />
              {text.beforeDayOne}
            </h2>
            <ul className="mt-4 space-y-2.5 font-sans text-base font-light leading-relaxed text-muted-foreground">
              {arrivalInfo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {localizedTour.itinerary.length > 0 ? (
          <DayTimeline
            days={localizedTour.itinerary.map((item, index) => ({
              day: item.day ?? index + 1,
              title: item.title,
              paragraphs: textParagraphs(item.activities),
              overnight: item.overnight,
              meals: 'meals' in item && item.meals ? String(item.meals) : undefined,
            }))}
            labels={{
              title: text.dayByDay,
              note: text.dayByDayNote,
              day: text.day,
              overnight: text.overnight,
              meals: text.meals,
              expand: text.expandAll,
              collapse: text.collapseAll,
            }}
          />
        ) : (
          <div id="itinerary" className="scroll-mt-28 rounded-2xl bg-stone p-6 md:p-8">
            <DetailHeading note={text.planOnRequestText}>{text.planOnRequestTitle}</DetailHeading>
            <a
              href={contactHref}
              className="mt-5 inline-flex min-h-11 items-center font-sans text-base font-medium text-forest underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold-dark"
            >
              {text.requestProposal}
            </a>
          </div>
        )}

        {importantNote ? (
          <p className="flex gap-3 rounded-2xl bg-gold/12 p-5 font-sans text-base font-light leading-relaxed text-foreground md:p-6">
            <Info className="mt-1 size-5 shrink-0 text-gold-dark" aria-hidden="true" />
            {importantNote}
          </p>
        ) : null}

        {localizedTour.included.length > 0 || localizedTour.excluded.length > 0 ? (
          <div id="practical-info" className="grid gap-5 md:grid-cols-2">
            <ServiceList title={text.includedTitle} items={localizedTour.included} included />
            <ServiceList title={text.notIncluded} items={localizedTour.excluded} included={false} />
          </div>
        ) : null}
      </DetailLayout>

      <PhotoMosaic
        title={`${localizedTour.title} ${text.inPictures}`}
        count={text.photos}
        photos={[...new Set(gallery)].map((src, index) => ({ src, alt: `${localizedTour.title}, ${index + 1}` }))}
      />
    </>
  )
}
