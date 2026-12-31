import Image from '@/components/shared/site-image'
import Link from 'next/link'
import { ArrowDown, ArrowLeft } from 'lucide-react'
import type { CSSProperties } from 'react'
import { HomePhoto } from '@/components/shared/home-photo'

const rails = [
  {
    motion: 'gallery-rail-up',
    photos: [
      { name: 'lalibela', alt: 'Church of St. George in Lalibela at sunset', position: '45% 50%' },
      { name: 'timkat', alt: 'Timkat crowds at the bath of Fasilides in Gondar', position: '42% 50%' },
      { name: 'blue-nile-falls', alt: 'Blue Nile Falls', position: '62% 50%' },
      { name: 'gondar', alt: 'Fasilides Castle in Gondar', position: '48% 50%' },
    ],
  },
  {
    motion: 'gallery-rail-down',
    photos: [
      { name: 'omo-valley-portrait', alt: 'Painted faces in the Omo Valley', position: '50% 50%' },
      { name: 'erta-ale', alt: 'Lava inside the Erta Ale volcano', position: '50% 50%' },
      { name: 'simien', alt: 'Rock towers of the Simien Mountains', position: '40% 50%' },
      { name: 'lake-assale', alt: 'Lake Assale at dusk', position: '32% 50%' },
    ],
  },
]

const rise = (delay: number) => ({ '--rise-delay': `${delay}ms` }) as CSSProperties

function RailPhoto({ photo, eager }: { photo: (typeof rails)[number]['photos'][number]; eager: boolean }) {
  const shared = {
    fill: true,
    sizes: '(max-width: 1024px) 80vw, 45vw',
    loading: eager ? ('eager' as const) : ('lazy' as const),
    className: 'object-cover',
    style: { objectPosition: photo.position },
  }

  return photo.name === 'omo-valley-portrait' ? (
    <Image src="/images/home/omo-valley-portrait.webp" alt={photo.alt} {...shared} sizes="(max-width: 1024px) 45vw, 25vw" />
  ) : (
    <HomePhoto name={photo.name} alt={photo.alt} {...shared} />
  )
}

export function GalleryHero() {
  return (
    <section className="relative isolate overflow-hidden bg-coffee text-cream lg:h-[100svh] lg:min-h-[640px]">
      {/* Keeps the menu readable where it runs over the photos. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-44 bg-gradient-to-b from-coffee via-coffee/70 to-transparent lg:block" />
      <div className="mx-auto grid h-full max-w-[1600px] lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="flex flex-col px-4 pb-12 pt-32 sm:px-6 md:pt-40 lg:justify-center lg:pb-10 lg:pl-16 lg:pr-0">
          <Link
            href="/"
            className="hero-rise inline-flex w-fit items-center gap-2 font-sans text-sm text-cream/75 transition-colors hover:text-gold"
          >
            <ArrowLeft className="size-4" />
            Back Home
          </Link>
          <h1
            style={rise(120)}
            className="hero-rise mt-8 text-balance font-serif text-5xl font-medium leading-[1.02] text-cream sm:text-6xl xl:text-7xl"
          >
            Discover Ethiopia Through Our Gallery
          </h1>
          <p
            style={rise(260)}
            className="hero-rise mt-7 max-w-xl text-pretty font-sans text-base font-light leading-relaxed text-cream/84 md:text-lg"
          >
            A cinematic collection of landscapes, traditions, wildlife, architecture, and human
            connections photographed across Ethiopia&apos;s most extraordinary regions.
          </p>
          <div style={rise(400)} className="hero-rise mt-9">
            <a
              href="#collection"
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-gold px-7 font-sans text-xs font-bold uppercase tracking-widest text-coffee transition-colors duration-500 hover:bg-cream"
            >
              Explore Frames
              <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-1" />
            </a>
          </div>
        </div>

        <div className="relative grid h-[62vh] grid-cols-2 gap-3 overflow-hidden px-4 [mask-image:linear-gradient(transparent,black_10%,black_90%,transparent)] sm:gap-4 sm:px-6 lg:h-full lg:pr-8 lg:[mask-image:none]">
          {rails.map((rail, railIndex) => (
            <div key={rail.motion} className="relative overflow-hidden">
              <div className={`absolute inset-x-0 top-0 ${rail.motion}`}>
                {[...rail.photos, ...rail.photos].map((photo, index) => (
                  <div
                    key={`${photo.name}-${index}`}
                    aria-hidden={index >= rail.photos.length || undefined}
                    className="relative mb-3 aspect-[3/4] overflow-hidden rounded-2xl sm:mb-4"
                  >
                    <RailPhoto photo={photo} eager={railIndex + index < 2} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
