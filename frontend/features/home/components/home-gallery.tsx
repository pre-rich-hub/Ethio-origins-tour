'use client'

import Image from '@/components/shared/site-image'
import Link from 'next/link'
import { Pause, Play, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

type HomeGalleryImage = {
  src: string
  alt: string
  title: string
  place: string
}

export function HomeGallery({ items }: { items: HomeGalleryImage[] }) {
  const { t } = useLanguage()
  const [scene, setScene] = useState({ active: 0, previous: -1 })
  const [isPlaying, setIsPlaying] = useState(true)
  const activeImage = items[scene.active] ?? items[0]

  const show = (index: number) =>
    setScene((current) =>
      index === current.active ? current : { active: index, previous: current.active },
    )

  useEffect(() => {
    if (!isPlaying || items.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      if (document.hidden) return
      setScene(({ active }) => ({ active: (active + 1) % items.length, previous: active }))
    }, 4000)

    return () => window.clearInterval(timer)
  }, [isPlaying, items.length])

  if (!activeImage) return null

  return (
    <section
      id="gallery"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-black text-cream"
    >
      <div className="absolute inset-0 -z-10">
        {items.map((image, index) => {
          const isActive = index === scene.active
          const isNext = index === (scene.active + 1) % items.length
          if (!isActive && !isNext && index !== scene.previous) return null

          return (
            <Image
              key={image.src}
              src={cloudinaryImage(image.src, cloudinaryTransforms.hero)}
              alt={image.alt}
              aria-hidden={!isActive}
              fill
              sizes="100vw"
              className={`object-cover object-[50%_35%] transition-opacity duration-1000 ease-in-out ${
                isActive ? 'photo-settle opacity-100' : index === scene.previous ? 'photo-settle opacity-0' : 'opacity-0'
              }`}
            />
          )
        })}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 pb-28 pt-40 md:px-10 md:pb-24 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pl-16 lg:pr-28">
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.28em] text-gold">
            <Sparkles className="size-4" aria-hidden="true" />
            {t.gallery.eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-serif text-4xl font-medium leading-none text-cream md:text-6xl lg:text-7xl">
            {t.gallery.title}
          </h2>
          <p className="mt-5 max-w-xl font-sans text-sm font-light leading-relaxed text-cream/85 md:text-base">
            {t.gallery.description}
          </p>
          <div className="mt-8 flex items-center gap-4">
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center border border-gold bg-gold px-7 py-4 font-sans text-[0.7rem] font-bold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-cream"
            >
              {t.gallery.view}
            </Link>
            <button
              type="button"
              onClick={() => setIsPlaying((value) => !value)}
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-cream/35 bg-black/25 text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold motion-reduce:hidden"
              aria-label={isPlaying ? t.gallery.pause : t.gallery.play}
            >
              {isPlaying ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </Reveal>

        <div className="grid w-full max-w-[17.5rem] shrink-0 grid-cols-6 sm:max-w-md gap-2 lg:w-[26rem] lg:grid-cols-3 lg:gap-3">
          {items.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => {
                show(index)
                setIsPlaying(false)
              }}
              aria-current={scene.active === index || undefined}
              className={`relative aspect-square overflow-hidden rounded-lg border transition-all duration-300 lg:aspect-video ${
                scene.active === index
                  ? 'border-gold opacity-100'
                  : 'border-cream/30 opacity-65 hover:border-cream/60 hover:opacity-100'
              }`}
              aria-label={`${t.gallery.show} ${image.title}`}
            >
              <Image
                src={cloudinaryImage(image.src, cloudinaryTransforms.thumbnail)}
                alt=""
                fill
                sizes="150px"
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
