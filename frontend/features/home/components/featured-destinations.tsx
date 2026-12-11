'use client'

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/shared/section-heading'
import type { Destination } from '@/features/destinations'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

const AUTOPLAY_INTERVAL_MS = 4500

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
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanScrollPrev(el.scrollLeft > 4)
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState, visibleDestinations.length])

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('a')
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  // Auto-advance the carousel; pauses on hover, focus, touch, off-screen,
  // hidden tab, and for visitors who prefer reduced motion.
  const pausedRef = useRef(false)
  const visibleRef = useRef(false)
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
      },
      { threshold: 0.4 },
    )
    observer.observe(el)

    const id = setInterval(() => {
      if (pausedRef.current || !visibleRef.current || document.hidden) return
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        scrollByCard(1)
      }
    }, AUTOPLAY_INTERVAL_MS)

    return () => {
      clearInterval(id)
      observer.disconnect()
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    }
  }, [visibleDestinations.length])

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
    'inline-flex size-11 items-center justify-center border border-cream/40 text-cream transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-30'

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
          onMouseEnter={pauseAutoplay}
          onMouseLeave={() => resumeAutoplay()}
          onFocusCapture={pauseAutoplay}
          onBlurCapture={() => resumeAutoplay()}
          onTouchStart={pauseAutoplay}
          onTouchEnd={() => resumeAutoplay(6000)}
        >
        <div className="mt-10 hidden justify-end gap-3 md:mt-12 md:flex">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous destinations"
            className={arrowClass}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollNext}
            aria-label="Next destinations"
            className={arrowClass}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div ref={scrollerRef} className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [scrollbar-width:thin] [scrollbar-color:rgba(250,246,236,0.35)_transparent] md:mt-5 md:gap-6">
          {visibleDestinations.map((d, index) => (
            <Link
              key={d.name}
              href={`/destinations/${d.slug}`}
              onClick={() =>
                trackSeoEvent('destination_card_clicked', {
                  destinationSlug: d.slug,
                  ctaLocation: 'homepage_featured_destinations',
                })
              }
              aria-label={`Open dedicated page for ${d.name}`}
              className="group block h-[400px] min-w-[calc(100vw-2rem)] snap-center cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold transition-transform duration-500 ease-out hover:-translate-y-1.5 sm:h-[440px] sm:min-w-[360px] lg:h-[480px] lg:min-w-[370px] xl:min-w-[390px]"
            >
              <article
                className="relative flex size-full overflow-hidden rounded-none border border-cream/18 bg-coffee shadow-2xl shadow-black/25 transition-colors duration-500 group-hover:border-gold/60"
              >
                <Image
                  src={cloudinaryImage(d.image || '/placeholder.svg', cloudinaryTransforms.card)}
                  alt={d.name}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 2rem), 420px"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />
                <div className="absolute inset-0 bg-coffee/0 transition-colors duration-500 group-hover:bg-coffee/10" />
                <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between gap-3 sm:inset-x-6 sm:top-6">
                  <span className="font-serif text-2xl leading-none text-gold drop-shadow">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {d.duration ? (
                    <span className="border border-cream/25 bg-black/35 px-3 py-1.5 font-sans text-[0.6rem] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm sm:text-[0.62rem]">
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
                  <span className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 border border-cream/90 px-5 font-sans text-[0.64rem] font-bold uppercase tracking-[0.16em] text-cream transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-coffee sm:mt-6 sm:h-12 sm:w-auto sm:min-w-40 sm:text-[0.66rem] sm:tracking-[0.22em]">
                    {t.destinations.exploreTrip}
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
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
