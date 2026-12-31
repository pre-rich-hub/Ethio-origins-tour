'use client'

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/shared/section-heading'
import type { Destination } from '@/features/destinations'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

const AUTOPLAY_INTERVAL_MS = 1000

const featuredDestinationSlugs = [
  'lalibela',
  'omo-valley',
  'danakil-depression',
  'bale-mountains-national-park',
  'wenchi-crater-lake',
  'awash-national-park',
]

export function FeaturedDestinations({ items }: { items: Destination[] }) {
  const { t } = useLanguage()
  const visibleDestinations = [
    ...featuredDestinationSlugs
      .map((slug) =>
        items.find((destination) => destination.slug === slug),
      )
      .filter((destination): destination is Destination => Boolean(destination)),
    ...items,
  ].filter(
    (destination, index, allDestinations) =>
      allDestinations.findIndex((item) => item.slug === destination.slug) === index,
  ).slice(0, 6)

  const scrollerRef = useRef<HTMLDivElement>(null)
  const count = visibleDestinations.length
  const [playing, setPlaying] = useState(true)

  // The cards are on the page twice, so the row can keep moving in one direction:
  // once it reaches the second set it jumps back to the same card in the first set.
  const step = (direction: 1 | -1) => {
    const el = scrollerRef.current
    const cards = el?.querySelectorAll<HTMLElement>('a')
    if (!el || !cards || cards.length <= count) return

    const cardStep = cards[1].offsetLeft - cards[0].offsetLeft
    let index = Math.round(el.scrollLeft / cardStep)
    if (direction === 1 && index >= count) index -= count
    if (direction === -1 && index <= 0) index += count
    el.scrollTo({ left: index * cardStep, behavior: 'instant' })
    el.scrollTo({ left: (index + direction) * cardStep, behavior: 'smooth' })
  }

  // Moves on every second. Rests only while a visitor swipes or tabs through the
  // cards, off screen, in a hidden tab, and for visitors who prefer reduced motion.
  const pausedRef = useRef(false)
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el || !playing) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let visible = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.2 },
    )
    observer.observe(el)

    const id = setInterval(() => {
      if (pausedRef.current || !visible || document.hidden) return
      step(1)
    }, AUTOPLAY_INTERVAL_MS)

    return () => {
      clearInterval(id)
      observer.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, playing])

  useEffect(
    () => () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    },
    [],
  )

  const pauseAutoplay = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    pausedRef.current = true
  }
  const resumeAutoplay = (delay = 0) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false
    }, delay)
  }

  const arrowClass =
    'inline-flex size-11 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

  return (
    <section
      id="destinations"
      className="overflow-hidden bg-[linear-gradient(115deg,oklch(0.18_0.03_150),oklch(0.22_0.035_55)_48%,oklch(0.13_0.025_50))] py-16 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.destinations.eyebrow}
          title={t.destinations.title}
          description={t.destinations.description}
          tone="light"
        />

        <div className="mt-6 text-center">
          <Link
            href="/destinations"
            className="inline-flex max-w-full items-center justify-center border border-cream/30 px-4 py-3 text-center font-sans text-[0.68rem] uppercase tracking-[0.16em] text-cream transition-colors hover:border-gold hover:text-gold sm:px-5 sm:text-xs sm:tracking-widest"
          >
            {t.destinations.exploreDestinations}
          </Link>
        </div>

        <div
          onFocusCapture={(event) => {
            if (event.target.matches(':focus-visible')) pauseAutoplay()
          }}
          onBlurCapture={() => resumeAutoplay()}
          onTouchStart={pauseAutoplay}
          onTouchEnd={() => resumeAutoplay(2000)}
        >
        <div className="mt-10 flex justify-end gap-3 md:mt-12">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? t.hero.pause : t.hero.play}
            className={`${arrowClass} motion-reduce:hidden`}
          >
            {playing ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous destinations"
            className={arrowClass}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next destinations"
            className={arrowClass}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div ref={scrollerRef} className="relative mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6">
          {[...visibleDestinations, ...visibleDestinations].map((d, index) => (
            <Link
              key={`${d.slug}-${index}`}
              aria-hidden={index >= count || undefined}
              tabIndex={index >= count ? -1 : undefined}
              href={`/destinations/${d.slug}`}
              onClick={() =>
                trackSeoEvent('destination_card_clicked', {
                  destinationSlug: d.slug,
                  ctaLocation: 'homepage_featured_destinations',
                })
              }
              aria-label={`Open dedicated page for ${d.name}`}
              className="group block h-[400px] rounded-2xl min-w-[calc(100vw-2rem)] snap-start cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:h-[440px] sm:min-w-[360px] lg:h-[480px] lg:min-w-[370px] xl:min-w-[390px]"
            >
              <article
                className="relative flex size-full overflow-hidden rounded-2xl border border-cream/15 bg-coffee shadow-2xl shadow-black/25 transition-colors duration-500 group-hover:border-gold/60"
              >
                <Image
                  src={cloudinaryImage(d.image || '/placeholder.svg', cloudinaryTransforms.card)}
                  alt={d.name}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2rem), 420px"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />
                <div className="absolute inset-0 bg-coffee/0 transition-colors duration-500 group-hover:bg-coffee/10" />
                <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between gap-3 sm:inset-x-6 sm:top-6">
                  <span className="font-serif text-2xl leading-none text-gold drop-shadow">
                    {String((index % count) + 1).padStart(2, '0')}
                  </span>
                  {d.duration ? (
                    <span className="rounded-full border border-cream/25 bg-black/35 px-3 py-1.5 font-sans text-[0.6rem] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm sm:text-[0.62rem]">
                      {d.duration}
                    </span>
                  ) : null}
                </div>
                <div className="relative z-10 mt-auto flex flex-col justify-end p-5 text-cream sm:p-6 md:p-7">
                  <p className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold sm:text-[0.64rem] sm:tracking-[0.32em]">
                    {d.place}
                  </p>
                  <h3 className="mt-2 max-w-[18rem] font-sans text-base font-bold uppercase leading-snug tracking-[0.1em] text-cream sm:mt-4 sm:tracking-[0.18em] md:text-lg">
                    {d.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 max-w-[20rem] font-sans text-sm font-light leading-relaxed text-cream/80">
                    {d.description}
                  </p>
                  <span className="mt-5 flex items-center justify-between border-t border-cream/20 pt-4 font-sans text-[0.66rem] font-bold uppercase tracking-[0.18em] text-cream transition-colors duration-500 group-hover:text-gold sm:mt-6">
                    {t.destinations.exploreTrip}
                    <span className="inline-flex size-10 items-center justify-center rounded-full border border-cream/50 text-cream transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-coffee">
                      <ArrowRight className="size-4 -rotate-45 transition-transform duration-500 ease-out group-hover:rotate-0" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
        </div>

        <div className="mt-6 text-center md:mt-8">
          <Link
            href="/destinations"
            className="inline-flex h-12 w-full max-w-xs items-center justify-center border border-cream/80 px-6 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-cream hover:text-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto sm:max-w-none sm:text-xs sm:tracking-widest"
          >
            {t.destinations.exploreMore}
          </Link>
        </div>
      </div>
    </section>
  )
}
