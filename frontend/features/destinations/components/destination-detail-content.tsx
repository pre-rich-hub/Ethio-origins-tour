'use client'

import { CalendarDays, Clock, MapPin, Sparkles, Users } from 'lucide-react'
import { DetailCard } from '@/components/detail/detail-card'
import { DetailHeading, DetailLayout } from '@/components/detail/detail-layout'
import { HighlightsCard } from '@/components/detail/detail-lists'
import { PhotoMosaic } from '@/components/detail/photo-mosaic'
import { useLanguage } from '@/lib/i18n/language'
import { getLocalizedDestination } from '../lib/destination-localization'
import type { Destination } from '../types/destination'

export function DestinationDetailContent({ destination }: { destination: Destination }) {
  const { language, t } = useLanguage()
  const text = t.destinationsPage
  const localizedDestination = getLocalizedDestination(destination, language)
  // The introduction often begins with the description, which is shown first.
  const lead = localizedDestination.description
  const rest = localizedDestination.intro.replace(lead, '').trim()

  return (
    <>
      <DetailLayout
        intro={
          <>
            <div id="overview" className="space-y-5">
              <p className="max-w-[62ch] font-serif text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
                {lead}
              </p>
              {rest ? (
                <p className="max-w-[70ch] font-sans text-base font-light leading-relaxed text-muted-foreground md:text-lg">
                  {rest}
                </p>
              ) : null}
            </div>
            <HighlightsCard title={t.toursPage.highlights} items={localizedDestination.highlights} />
          </>
        }
        card={
          <DetailCard
            title={text.cardTitle}
            note={text.cardNote}
            facts={[
              { icon: MapPin, label: text.region, value: localizedDestination.region },
              { icon: Sparkles, label: text.bestFor, value: localizedDestination.bestFor },
              { icon: Clock, label: text.planning, value: localizedDestination.duration },
              { icon: Users, label: text.travelStyle, value: t.toursPage.privateGroup },
            ]}
            action={{
              label: text.planTrip,
              href: `/contact?tour=${encodeURIComponent(localizedDestination.name)}`,
            }}
            whatsApp={{
              label: t.toursPage.askWhatsApp,
              message: `Hello Ethio Origins Tour, I would like to visit ${destination.name}.`,
            }}
          />
        }
      >
        <section id="sample-flow" className="scroll-mt-28">
          <DetailHeading note={text.sampleDescription}>{text.sampleTitle}</DetailHeading>
          <ol className="relative mt-8 space-y-6 before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-gold/40">
            {localizedDestination.itinerary.map((step, index) => (
              <li key={step} className="relative flex min-h-10 items-center pl-14 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-gold/50 bg-background font-sans text-sm font-medium text-forest"
                >
                  {index + 1}
                </span>
                <span className="font-serif text-xl font-medium leading-snug text-foreground md:text-2xl">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="flex items-center gap-3 font-serif text-2xl font-medium text-foreground">
              <CalendarDays className="size-5 shrink-0 text-gold-dark" aria-hidden="true" />
              {text.bestTime}
            </h2>
            <p className="mt-4 font-sans text-base font-light leading-relaxed text-muted-foreground">
              {destination.bestTimeToVisit}
            </p>
          </div>
          <div className="rounded-2xl bg-stone p-6 md:p-8">
            <h2 className="flex items-center gap-3 font-serif text-2xl font-medium text-foreground">
              <Sparkles className="size-5 shrink-0 text-gold-dark" aria-hidden="true" />
              {text.events}
            </h2>
            <ul className="mt-4 space-y-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
              {destination.events.map((event) => (
                <li key={event}>{event}</li>
              ))}
            </ul>
          </div>
        </div>
      </DetailLayout>

      <PhotoMosaic
        title={`${localizedDestination.name} ${t.toursPage.inPictures}`}
        count={t.toursPage.photos}
        photos={(destination.gallery ?? []).map((src, index) => ({ src, alt: `${destination.name}, ${index + 1}` }))}
      />
    </>
  )
}
