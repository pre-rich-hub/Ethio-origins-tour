'use client'

import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import Image from '@/components/shared/site-image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/shared/reveal'
import type { Destination } from '@/features/destinations'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

// Slow enough to read a card and click it while the row moves.
const GLIDE_PIXELS_PER_SECOND = 55
// Enough repeats for the row to loop without a gap, even on very wide screens.
const COPIES = 3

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

  // The cards are on the page several times, so the row can keep moving in one direction:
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

  // Glides without stopping, like a slow film strip. Rests only while a visitor swipes, uses
  // the arrows or tabs through the cards, off screen, and for visitors who prefer reduced motion.
  const pausedRef = useRef(false)
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = scrollerRef.current
    if (!el || !playing) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let last = 0
    // Kept here because browsers round scrollLeft, which would swallow such small steps.
    let position = el.scrollLeft

    const glide = (now: number) => {
      frame = requestAnimationFrame(glide)
      const elapsed = Math.min(now - last, 100)
      last = now
      if (pausedRef.current) {
        position = el.scrollLeft
        return
      }
      const cards = el.querySelectorAll<HTMLElement>('a')
      if (cards.length <= count) return
      const loop = cards[count].offsetLeft - cards[0].offsetLeft
      position = (position + (elapsed / 1000) * GLIDE_PIXELS_PER_SECOND) % loop
      el.scrollLeft = position
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      position = el.scrollLeft
      frame = requestAnimationFrame(glide)
    })
    observer.observe(el)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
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

  const stepByHand = (direction: 1 | -1) => {
    pauseAutoplay()
    step(direction)
    resumeAutoplay(2500)
  }

  const arrowClass =
    'inline-flex size-11 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

  return (
    <section
      id="destinations"
      className="overflow-hidden bg-[linear-gradient(115deg,oklch(0.18_0.03_150),oklch(0.22_0.035_55)_48%,oklch(0.13_0.025_50))] py-16 md:py-24"
    >
      <Reveal className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <div>
          <p className="font-sans text-xs uppercase tracking-luxe text-gold">{t.destinations.eyebrow}</p>
          <h2 className="mt-4 max-w-3xl text-balance font-serif text-4xl font-medium leading-[1.04] text-cream md:text-6xl">
            {t.destinations.title}
          </h2>
          <p className="mt-5 max-w-xl text-pretty font-sans text-base font-light leading-relaxed text-cream/75">
            {t.destinations.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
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
          <button type="button" onClick={() => stepByHand(-1)} aria-label="Previous destinations" className={arrowClass}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => stepByHand(1)} aria-label="Next destinations" className={arrowClass}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Reveal>

      <Reveal delay={2}>
        <div
          ref={scrollerRef}
          onFocusCapture={(event) => {
            if (event.target.matches(':focus-visible')) pauseAutoplay()
          }}
          onBlurCapture={() => resumeAutoplay()}
          onTouchStart={pauseAutoplay}
          onTouchEnd={() => resumeAutoplay(2000)}
          className="explore-row relative mt-10 flex gap-4 overflow-x-auto pb-12 pt-3 [scrollbar-width:none] md:mt-14 md:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {Array.from({ length: COPIES }, () => visibleDestinations)
            .flat()
            .map((d, index) => (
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
                  className="group block h-[380px] w-[82vw] flex-none touch-manipulation rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:w-[380px] lg:h-[420px] lg:w-[420px]"
                >
                  <article
                    className="relative size-full overflow-hidden rounded-2xl bg-coffee shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
                  >
                    <Image
                      src={cloudinaryImage(d.image || '/placeholder.svg', cloudinaryTransforms.card)}
                      alt={d.name}
                      fill
                      sizes="(max-width: 640px) 60vw, 420px"
                      className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end gap-5 p-6 text-cream md:p-7">
                      <div className="min-w-0 flex-1">
                        <p className="font-sans text-xs uppercase tracking-wider text-gold">{d.place}</p>
                        <h3 className="mt-2 font-serif text-3xl font-medium leading-tight text-cream">{d.name}</h3>
                        <p className="mt-2 line-clamp-2 font-sans text-sm font-light leading-relaxed text-cream/85">
                          {d.description}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-cream/50 text-cream transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-coffee"
                      >
                        <ArrowRight className="size-5 -rotate-45 transition-transform duration-500 ease-out group-hover:rotate-0" />
                      </span>
                    </div>
                  </article>
                </Link>
            ))}
        </div>
      </Reveal>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          href="/destinations"
          className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-sm border border-cream/40 px-7 font-sans text-xs uppercase tracking-widest text-cream transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto"
        >
          {t.destinations.exploreDestinations}
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
