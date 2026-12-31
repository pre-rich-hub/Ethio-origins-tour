'use client'

import Image, { type ImageLoaderProps } from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronDown, Pause, Play } from 'lucide-react'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'
import { homePhotoLoader } from '@/lib/images/home-photos'

const heroFrames = [
  {
    src: '/images/home/lalibela.webp',
    alt: 'Church of St. George in Lalibela at sunset, carved down into the rock',
    move: 'hero-push-in',
    position: '50% 45%',
  },
  {
    src: '/images/home/timkat.webp',
    alt: 'Crowds in white gathered around the bath of Fasilides in Gondar for Timkat',
    move: 'hero-pull-out',
    position: '45% 50%',
  },
  {
    src: '/images/home/simien.webp',
    alt: 'Rock towers and deep valleys of the Simien Mountains',
    move: 'hero-pan-left',
    position: '45% 55%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782422861/IMG-20260511-WA0023_l9w0jc.jpg',
    alt: 'Two elephants meeting on a forest track in Ethiopia',
    move: 'hero-push-in',
    position: '50% 76%',
  },
  {
    src: '/images/home/erta-ale.webp',
    alt: 'Glowing lava inside the crater of the Erta Ale volcano',
    move: 'hero-push-in',
    position: '50% 55%',
  },
  {
    src: '/images/home/addis-ababa.webp',
    alt: 'Addis Ababa at night with the Science Museum lit up',
    move: 'hero-pan-right',
    position: '50% 50%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782246561/Private_Omo_Valley_Tours_From_Addis_Ababa_xvpppa.jpg',
    alt: 'Dancers silhouetted at sunset in the Omo Valley',
    move: 'hero-pan-right',
    position: '50% 45%',
  },
  {
    src: '/images/home/blue-nile-falls.webp',
    alt: 'Blue Nile Falls with a rainbow in the spray',
    move: 'hero-pull-out',
    position: '60% 55%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782373760/Day_trek_to_Simien_Mountain_m7u1xw.jpg',
    alt: 'Gelada monkeys grazing below the Simien Mountains',
    move: 'hero-pan-left',
    position: '50% 55%',
  },
  {
    src: '/images/home/harar.webp',
    alt: 'Harar Gate lit up at night beside the Living Museum sign',
    move: 'hero-push-in',
    position: '65% 50%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782248872/4996249580453896_lrt6x7.jpg',
    alt: 'Green and orange mineral pools in the Danakil Depression',
    move: 'hero-pull-out',
    position: '50% 60%',
  },
  {
    src: '/images/home/gondar.webp',
    alt: 'Fasilides Castle in Gondar under a cloudy sky',
    move: 'hero-push-in',
    position: '50% 45%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782422791/IMG-20251228-WA0021_xliusy.jpg',
    alt: 'Lake winding between green hills in the Ethiopian highlands',
    move: 'hero-pan-left',
    position: '50% 50%',
  },
  {
    src: '/images/home/lake-assale.webp',
    alt: 'Rock island mirrored in the salt water of Lake Assale at dusk',
    move: 'hero-pan-right',
    position: '35% 45%',
  },
]

const SCENE_MS = 6000

const rise = (delay: number) => ({ '--rise-delay': `${delay}ms` }) as CSSProperties

const heroLoader = ({ src, width }: ImageLoaderProps) =>
  src.startsWith('/images/home/')
    ? homePhotoLoader({ src, width })
    : src.replace('/image/upload/', `/image/upload/f_auto,q_auto:good,w_${width},c_limit/`)

export function Hero() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const [scene, setScene] = useState({ active: 0, previous: -1 })
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  // The film starts once the first photo has arrived. Only the current photo, the one
  // fading out and the one coming next are on the page, so later photos load as needed.
  const [started, setStarted] = useState(false)
  const loaded = useRef(new Set<number>())
  const failed = useRef(new Set<number>())
  const [upNext, setUpNext] = useState(1)

  const handleLoad = (index: number) => {
    loaded.current.add(index)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setStarted(true)
  }

  const handleError = (index: number) => {
    failed.current.add(index)
    setStarted(true)
    setUpNext((current) => (current === index ? (index + 1) % heroFrames.length : current))
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started || paused || !inView) return

    let timer: ReturnType<typeof setTimeout>
    const advance = () => {
      // Wait for a photo that is still on its way instead of fading to an empty frame.
      if (document.hidden || !loaded.current.has(upNext)) {
        timer = setTimeout(advance, 400)
        return
      }
      let following = (upNext + 1) % heroFrames.length
      while (failed.current.has(following) && following !== upNext) {
        following = (following + 1) % heroFrames.length
      }
      setScene({ active: upNext, previous: scene.active })
      setUpNext(following)
    }
    timer = setTimeout(advance, SCENE_MS)
    return () => clearTimeout(timer)
  }, [started, paused, inView, scene, upNext])

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`${paused || !inView ? 'hero-paused ' : ''}relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest pt-24 sm:pt-28`}
    >
      <div className="absolute inset-0 z-0">
        {heroFrames.map((frame, index) => {
          const isActive = index === scene.active
          const isNext = started && index === upNext
          if (!isActive && !isNext && index !== scene.previous) return null
          const isMoving = isActive || index === scene.previous

          return (
            <div
              key={frame.src}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                loader={heroLoader}
                src={frame.src}
                alt={frame.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : 'eager'}
                sizes="(max-width: 640px) 130vw, 100vw"
                onLoad={() => handleLoad(index)}
                onError={() => handleError(index)}
                style={
                  { objectPosition: frame.position, '--hero-move': frame.move } as CSSProperties
                }
                className={`object-cover ${isMoving ? 'hero-camera' : ''}`}
              />
            </div>
          )
        })}
      </div>
      <div className="absolute inset-0 z-[1] bg-black/20" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_52%,rgba(8,16,12,0.5)_0%,rgba(8,16,12,0.26)_42%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/2 bg-gradient-to-t from-black/70 via-black/24 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl justify-center px-4 py-16 text-center sm:py-12 sm:px-6 md:px-8">
        <div className="mx-auto max-w-4xl">
          <p
            className="hero-rise mb-5 flex items-center justify-center gap-2 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-gold sm:gap-3 sm:text-xs sm:tracking-luxe md:text-sm"
          >
            {t.hero.eyebrow}
          </p>
          <h1
            style={rise(120)}
            className="hero-rise mx-auto max-w-[22rem] text-balance font-serif text-4xl font-medium leading-[0.98] text-cream min-[380px]:text-5xl sm:max-w-none sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {t.hero.title}
          </h1>
          <p
            style={rise(260)}
            className="hero-rise mx-auto mt-5 max-w-[21rem] text-pretty font-sans text-sm font-light leading-relaxed text-cream/86 sm:mt-7 sm:max-w-2xl sm:text-base md:text-lg"
          >
            {t.hero.description}
          </p>
          <div
            style={rise(400)}
            className="hero-rise mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
          >
            <Link
              href="/tours"
              className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-sm bg-gold px-6 font-sans text-xs uppercase tracking-widest text-coffee shadow-[0_18px_40px_-18px_rgba(201,162,39,0.9)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_48px_-16px_rgba(201,162,39,1)] sm:h-14 sm:w-auto sm:px-7 sm:text-sm"
            >
              {t.hero.primaryCta}
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
            <a
              href="/contact"
              onClick={() =>
                trackSeoEvent('main_contact_cta_clicked', {
                  route: '/',
                  ctaLocation: 'homepage_hero',
                })
              }
              className="inline-flex h-12 w-full items-center justify-center rounded-sm border border-cream/55 px-6 font-sans text-xs uppercase tracking-widest text-cream backdrop-blur-sm transition-colors hover:bg-cream/10 sm:h-14 sm:w-auto sm:px-7 sm:text-sm"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      <a
        href="/#trust"
        aria-label={t.hero.scroll}
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-cream/80 sm:bottom-8"
      >
        <ChevronDown className="size-7" />
      </a>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? t.hero.play : t.hero.pause}
        className="absolute bottom-3 left-1/2 z-10 ml-6 inline-flex size-10 items-center justify-center text-cream/50 transition-colors hover:text-gold motion-reduce:hidden sm:bottom-6"
      >
        {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
      </button>
    </section>
  )
}
