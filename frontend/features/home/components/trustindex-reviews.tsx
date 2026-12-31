'use client'

import Image, { type ImageLoaderProps } from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'
import { homePhotoLoader } from '@/lib/images/home-photos'
import { siteConfig } from '@/lib/seo/site-config'

type TripadvisorReview = {
  id: string
  author: string
  location: string
  title: string
  tripType: string
  date: string
  excerpt: string
  photo: { src: string; alt: string }
}

const tripadvisorReviews: TripadvisorReview[] = [
  {
    id: 'iliyanna-n',
    author: 'Iliyana N',
    location: 'Yeoju-si, South Korea',
    title: 'The Perfect Introduction to Addis Ababa',
    tripType: 'Couples',
    date: 'July 2026',
    excerpt:
      'A thoughtful Addis Ababa introduction with history, culture, daily life, Lucy, Holy Trinity Cathedral, city viewpoints, and a guide who kept the day flexible.',
    photo: {
      src: '/images/home/addis-ababa.webp',
      alt: 'Addis Ababa lit up at night',
    },
  },
  {
    id: 'hyun-k',
    author: 'Hyun K',
    location: 'South Korea',
    title: 'Trust and choose the best choice',
    tripType: 'Couples',
    date: 'July 2026',
    excerpt:
      'A smooth Ethiopia journey across Danakil, Erta Ale, Lalibela, and Addis Ababa, with practical care before and during the trip.',
    photo: {
      src: '/images/home/erta-ale.webp',
      alt: 'Lava glowing inside the Erta Ale crater',
    },
  },
  {
    id: 'vacationfixation',
    author: 'vacationfixation',
    location: 'Brooklyn, New York',
    title: 'An unforgettable Ethiopia tour',
    tripType: 'Solo',
    date: 'July 2026',
    excerpt:
      'A passionate, professional Addis Ababa guide brought the National Museum to life and helped the guest discover excellent local honey.',
    photo: {
      src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782309635/Ethiopian_Museum_of_Science_ugmsqk.jpg',
      alt: 'Science Museum in Addis Ababa',
    },
  },
  {
    id: 'goh-l',
    author: 'Goh L',
    location: 'Tripadvisor traveler',
    title: 'Well done',
    tripType: 'Traveler',
    date: 'June 2026',
    excerpt:
      'Experienced, friendly, knowledgeable guiding with clear English and steady support throughout the visit.',
    photo: {
      src: '/images/home/lalibela.webp',
      alt: 'Church of St. George in Lalibela',
    },
  },
  {
    id: 'tourist20479391952',
    author: 'Tourist20479391952',
    location: 'Tripadvisor traveler',
    title: 'Great time, will recommend',
    tripType: 'Traveler',
    date: 'June 2026',
    excerpt:
      'A culturally rich tour led by a knowledgeable guide who kept the experience comfortable, thoughtful, and well paced.',
    photo: {
      src: '/images/home/gondar.webp',
      alt: 'Fasilides Castle in Gondar',
    },
  },
  {
    id: 'amon-g',
    author: 'Amon G',
    location: 'Tripadvisor traveler',
    title: 'Great experience',
    tripType: 'Friends',
    date: 'June 2026',
    excerpt:
      'A warm day trip with Asfaw, whose local expertise helped the group feel looked after from start to finish.',
    photo: {
      src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782305237/Portuguese_bridge_in_Ethiopia_lcrpjy.jpg',
      alt: 'Old Portuguese Bridge near Debre Libanos',
    },
  },
]

const avatarColors = ['bg-[#7a56c2]', 'bg-forest', 'bg-[#9a4524]', 'bg-[#2f6c8f]', 'bg-[#b3702a]', 'bg-[#8c3b5a]']

const reviewPhotoLoader = ({ src, width }: ImageLoaderProps) =>
  src.startsWith('/images/home/')
    ? homePhotoLoader({ src, width })
    : src.replace('/image/upload/', `/image/upload/f_auto,q_auto:good,w_${width},h_${width},c_fill,g_auto/`)

function TripadvisorOwl({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 6 6 0 0 0 6-5.998 5.982 5.982 0 0 0-1.957-4.432L24 6.648h-4.35a13.573 13.573 0 0 0-7.644-2.353zM12 6.255c1.531 0 3.063.303 4.504.903C13.943 8.138 12 10.43 12 13.1c0-2.671-1.942-4.962-4.504-5.942A11.72 11.72 0 0 1 12 6.256zM6.002 9.157a4.059 4.059 0 1 1 0 8.118 4.059 4.059 0 0 1 0-8.118zm11.992.002a4.057 4.057 0 1 1 .003 8.115 4.057 4.057 0 0 1-.003-8.115zm-11.992 1.93a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256zm11.992 0a2.128 2.128 0 0 0 0 4.256 2.128 2.128 0 0 0 0-4.256z" />
    </svg>
  )
}

export function TrustindexReviews() {
  const { t } = useLanguage()
  const scrollerRef = useRef<HTMLDivElement>(null)
  const autoScrollPausedRef = useRef(false)

  const scrollReviews = useCallback((direction: 'previous' | 'next') => {
    const scroller = scrollerRef.current
    const firstCard = scroller?.firstElementChild as HTMLElement | null
    if (!scroller || !firstCard) return

    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 24
    const distance = firstCard.offsetWidth + gap
    const isAtStart = scroller.scrollLeft <= 8
    const isAtEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 8

    if (direction === 'next' && isAtEnd) {
      scroller.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (direction === 'previous' && isAtStart) {
      scroller.scrollTo({ left: scroller.scrollWidth, behavior: 'smooth' })
    } else {
      scroller.scrollBy({ left: direction === 'next' ? distance : -distance, behavior: 'smooth' })
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const interval = window.setInterval(() => {
      if (!autoScrollPausedRef.current && !document.hidden) {
        scrollReviews('next')
      }
    }, 5200)

    return () => window.clearInterval(interval)
  }, [scrollReviews])

  return (
    <>
      <section id="traveler-reviews" className="overflow-hidden bg-background py-16 md:py-24">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-6 md:px-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {t.testimonials.eyebrow}
            </p>
            <h2 className="mt-4 font-sans text-4xl font-black uppercase leading-none tracking-tight text-foreground md:text-5xl">
              Excellent
            </h2>
            <div className="mt-5 flex gap-1.5" role="img" aria-label="Rated 5 out of 5 on Tripadvisor">
              {[0, 1, 2, 3, 4].map((item) => (
                <Star key={item} className="size-9 fill-[#f5b800] text-[#f5b800] md:size-10" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-6 font-sans text-lg font-normal text-foreground">
              Based on{' '}
              <a
                href={siteConfig.social.tripadvisor}
                target="_blank"
                rel="noreferrer"
                className="border-b border-foreground font-bold transition-colors hover:border-gold-dark hover:text-gold-dark"
              >
                9 reviews
              </a>
            </p>
            <a
              href={siteConfig.social.tripadvisor}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex size-24 flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#34e0a1] text-black transition-transform hover:-translate-y-0.5"
            >
              <TripadvisorOwl className="size-11" />
              <span className="font-sans text-xs font-bold">Tripadvisor</span>
            </a>
          </Reveal>

          <Reveal delay={2} className="relative min-w-0">
            <button
              type="button"
              onClick={() => scrollReviews('previous')}
              className="absolute -left-9 top-[8.25rem] z-10 hidden lg:flex size-12 items-center justify-center rounded-full border border-coffee/10 bg-white text-foreground shadow-[0_8px_24px_-8px_rgba(24,55,43,0.45)] transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Previous Tripadvisor review"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews('next')}
              className="absolute -right-9 top-[8.25rem] z-10 hidden lg:flex size-12 items-center justify-center rounded-full border border-coffee/10 bg-white text-foreground shadow-[0_8px_24px_-8px_rgba(24,55,43,0.45)] transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Next Tripadvisor review"
            >
              <ChevronRight className="size-5" />
            </button>

            <div
              ref={scrollerRef}
              className="flex snap-x snap-mandatory gap-10 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              onMouseEnter={() => { autoScrollPausedRef.current = true }}
              onMouseLeave={() => { autoScrollPausedRef.current = false }}
              onTouchStart={() => { autoScrollPausedRef.current = true }}
              onTouchEnd={() => { autoScrollPausedRef.current = false }}
              onFocusCapture={() => { autoScrollPausedRef.current = true }}
              onBlurCapture={() => { autoScrollPausedRef.current = false }}
              aria-label="Tripadvisor review carousel"
            >
              {tripadvisorReviews.map((review, index) => (
                <article
                  key={review.id}
                  className="w-full flex-none snap-start sm:w-[27rem] lg:pl-7"
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex size-14 shrink-0 items-center justify-center rounded-full font-sans text-2xl font-normal text-white ${avatarColors[index % avatarColors.length]}`}
                    >
                      {review.author.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-sans text-lg font-bold text-foreground">{review.author}</h3>
                      <p className="truncate font-sans text-sm font-normal text-muted-foreground">
                        {review.location} · {review.tripType}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-5">
                    <div className="min-w-0 flex-1 font-serif text-lg font-normal leading-relaxed text-foreground">
                      <p className="font-bold">{review.title}</p>
                      <p className="line-clamp-4">{review.excerpt}</p>
                    </div>
                    <Image
                      loader={reviewPhotoLoader}
                      src={review.photo.src}
                      alt={review.photo.alt}
                      width={240}
                      height={240}
                      className="size-24 shrink-0 rounded-xl object-cover sm:size-28"
                    />
                  </div>

                  <a
                    href={siteConfig.social.tripadvisor}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block font-sans text-base font-medium text-muted-foreground transition-colors hover:text-gold-dark"
                    aria-label={`Read ${review.author}'s full review on Tripadvisor`}
                  >
                    Read full review
                  </a>
                  <p className="mt-1.5 font-sans text-xs font-normal text-muted-foreground">
                    Summary · {review.date}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex justify-end gap-3 lg:hidden">
              <button
                type="button"
                onClick={() => scrollReviews('previous')}
                className="flex size-12 items-center justify-center rounded-full border border-coffee/10 bg-white text-foreground shadow-[0_8px_24px_-8px_rgba(24,55,43,0.45)] transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label="Previous Tripadvisor review"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews('next')}
                className="flex size-12 items-center justify-center rounded-full border border-coffee/10 bg-white text-foreground shadow-[0_8px_24px_-8px_rgba(24,55,43,0.45)] transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label="Next Tripadvisor review"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <a
        href="#traveler-reviews"
        aria-label="View Ethio Origins Tour Tripadvisor reviews"
        className="fixed bottom-5 left-4 z-40 flex items-center gap-3 rounded-full border border-[#00aa6c]/40 bg-white/95 px-4 py-3 text-foreground shadow-xl shadow-black/15 backdrop-blur transition hover:-translate-y-0.5 hover:border-[#00aa6c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00aa6c] focus-visible:ring-offset-2 sm:bottom-6 sm:left-6"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-[#00aa6c] text-white" aria-hidden="true">
          <Star className="size-4 fill-current" />
        </span>
        <span className="leading-none">
          <span className="block font-sans text-sm font-black">5.0 Excellent</span>
          <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Tripadvisor
          </span>
        </span>
      </a>

    </>
  )
}
