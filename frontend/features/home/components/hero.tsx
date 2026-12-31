'use client'

import Image, { type ImageLoaderProps } from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronDown, Pause, Play } from 'lucide-react'
import { trackSeoEvent } from '@/lib/analytics/events'
import { useLanguage } from '@/lib/i18n/language'

// Scene names live in t.hero.scenes, in the same order.
const heroFrames = [
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782244137/Ancient_Wonders_The_Monolithic_Rock-Cut_Church_of_Lalibela_Ethiopia_gh7iwx.jpg',
    alt: 'Church of St. George carved into the rock at Lalibela',
    move: 'hero-push-in',
    position: '50% 64%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782373760/Day_trek_to_Simien_Mountain_m7u1xw.jpg',
    alt: 'Gelada monkeys grazing below the Simien Mountains',
    move: 'hero-pan-left',
    position: '50% 55%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782422861/IMG-20260511-WA0023_l9w0jc.jpg',
    alt: 'Two elephants meeting on a forest track in Ethiopia',
    move: 'hero-push-in',
    position: '50% 76%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782246561/Private_Omo_Valley_Tours_From_Addis_Ababa_xvpppa.jpg',
    alt: 'Dancers silhouetted at sunset in the Omo Valley',
    move: 'hero-pan-right',
    position: '50% 45%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782248872/4996249580453896_lrt6x7.jpg',
    alt: 'Green and orange mineral pools in the Danakil Depression',
    move: 'hero-pull-out',
    position: '50% 60%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782422791/IMG-20251228-WA0021_xliusy.jpg',
    alt: 'Lake winding between green hills in the Ethiopian highlands',
    move: 'hero-pan-left',
    position: '50% 50%',
  },
  {
    src: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782367798/Site_-_Fasil_Ghebbi_-_Gondar_1_ailinf.jpg',
    alt: 'Royal castles of Fasil Ghebbi in Gondar seen from above',
    move: 'hero-pull-out',
    position: '50% 45%',
  },
]

const heroLoader = ({ src, width }: ImageLoaderProps) =>
  src.replace('/image/upload/', `/image/upload/f_auto,q_auto:good,w_${width},c_limit/`)

export function Hero() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  // `run` changes on every step so the progress line restarts even on the same scene.
  const [scene, setScene] = useState({ active: 0, previous: -1, run: 0 })
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(true)
  // Photos are requested one after another, each once the one before has arrived.
  const [requested, setRequested] = useState(1)
  const loaded = useRef(new Set<number>())

  const handleLoad = (index: number) => {
    loaded.current.add(index)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setRequested((count) => Math.max(count, Math.min(index + 2, heroFrames.length)))
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const goTo = (index: number) =>
    setScene((current) => ({
      active: index,
      previous: index === current.active ? current.previous : current.active,
      run: current.run + 1,
    }))

  // Skip photos that have not arrived yet instead of fading to an empty frame.
  const advance = () => {
    for (let step = 1; step < heroFrames.length; step += 1) {
      const next = (scene.active + step) % heroFrames.length
      if (next === 0 || loaded.current.has(next)) return goTo(next)
    }
    goTo(scene.active)
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`${paused || !inView ? 'hero-paused ' : ''}relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest pt-24 sm:pt-28`}
    >
      <div className="absolute inset-0 z-0">
        {heroFrames.map((frame, index) => {
          if (index >= requested) return null
          const isActive = index === scene.active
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
                sizes="100vw"
                onLoad={() => handleLoad(index)}
                style={
                  { objectPosition: frame.position, '--hero-move': frame.move } as CSSProperties
                }
                className={`object-cover ${isMoving ? 'hero-camera' : ''}`}
              />
            </div>
          )
        })}
      </div>
      <div className="absolute inset-0 z-[1] bg-black/40" />
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_50%_52%,rgba(8,16,12,0.5)_0%,rgba(8,16,12,0.28)_45%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1/2 bg-gradient-to-t from-black/70 via-black/24 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl justify-center px-4 py-16 text-center sm:py-12 sm:px-6 md:px-8">
        <div className="mx-auto max-w-4xl">
          <p
            className="mb-5 flex items-center justify-center gap-2 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-gold sm:gap-3 sm:text-xs sm:tracking-luxe md:text-sm"
          >
            {t.hero.eyebrow}
          </p>
          <h1
            className="mx-auto max-w-[22rem] text-balance font-serif text-4xl font-medium leading-[0.98] text-cream min-[380px]:text-5xl sm:max-w-none sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {t.hero.title}
          </h1>
          <p
            className="mx-auto mt-5 max-w-[21rem] text-pretty font-sans text-sm font-light leading-relaxed text-cream/86 sm:mt-7 sm:max-w-2xl sm:text-base md:text-lg"
          >
            {t.hero.description}
          </p>
          <div
            className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
          >
            <Link
              href="/tours"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-gold px-6 font-sans text-xs uppercase tracking-widest text-coffee transition-transform hover:-translate-y-0.5 sm:h-14 sm:w-auto sm:px-7 sm:text-sm"
            >
              {t.hero.primaryCta}
              <ArrowRight className="size-4" />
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

          <div className="mt-7 grid grid-cols-[2.25rem_auto_2.25rem] items-center justify-center gap-x-4 gap-y-2 motion-reduce:hidden sm:grid-cols-[11rem_auto_11rem]">
            <span className="col-span-3 text-center font-serif text-sm text-cream/90 sm:col-span-1 sm:text-right sm:text-base">
              {t.hero.scenes[scene.active]}
            </span>
            <span aria-hidden className="col-start-2 row-start-2 flex gap-1.5 sm:row-start-1">
              {heroFrames.map((frame, index) => (
                <span
                  key={frame.src}
                  className="h-0.5 w-4 overflow-hidden rounded-full bg-cream/30 sm:w-7"
                >
                  {requested > 1 && index === scene.active && (
                    <span
                      key={scene.run}
                      onAnimationEnd={advance}
                      className="hero-progress block size-full origin-left bg-gold"
                    />
                  )}
                </span>
              ))}
            </span>
            <span className="col-start-1 row-start-2 flex sm:col-start-3 sm:row-start-1">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? t.hero.play : t.hero.pause}
                className="inline-flex size-9 items-center justify-center rounded-full border border-cream/35 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              </button>
            </span>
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
    </section>
  )
}
