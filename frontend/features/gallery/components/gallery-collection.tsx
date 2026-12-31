'use client'

import Image from '@/components/shared/site-image'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/shared/reveal'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'
import { galleryImages } from '../data/gallery-images'

type GalleryImage = (typeof galleryImages)[number]

const PAGE_SIZE = 24
// Tile heights in half-rem rows. Set in advance, so the wall never jumps while photos load.
const heights = [46, 34, 54, 38, 50, 34, 42, 56, 36, 48, 40]
// Uploads with black strips above and below the picture; enlarged so the strips fall outside the tile.
const letterboxed = ['c194d1dc', 'cd06f7b8', '99dc38c4', 'e45b91ba', '24e06c5b']

export function GalleryCollection({ items: allItems = galleryImages }: { items?: GalleryImage[] }) {
  // Photos that no longer exist on the server are left out.
  const [missing, setMissing] = useState<string[]>([])
  const items = allItems.filter((image) => !missing.includes(image.src))
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="collection" className="scroll-mt-24 bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-16">
        <Reveal className="mb-10 grid gap-5 md:mb-14 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="font-serif text-4xl font-medium leading-none text-foreground md:text-6xl">
            Ethiopia in Frames
          </h2>
          <p className="max-w-xl font-sans text-base font-light leading-relaxed text-muted-foreground lg:justify-self-end">
            From quiet rituals to monumental landscapes, each image is chosen to feel intentional,
            spacious, and alive, like a private archive opened for travelers who look closely.
          </p>
        </Reveal>

        <div className="grid grid-flow-row-dense auto-rows-[0.5rem] grid-cols-2 gap-x-3 sm:gap-x-4 lg:grid-cols-3 xl:grid-cols-4">
          {items.slice(0, visibleCount).map((image, index) => (
            <div
              key={image.src}
              className="pb-3 sm:pb-4"
              style={{ gridRowEnd: `span ${heights[index % heights.length]}` }}
            >
              <Reveal effect="curtain" delay={index % 4} className="h-full">
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`Open photo ${index + 1} of ${items.length}`}
                  className="group relative block size-full overflow-hidden rounded-2xl bg-stone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <span
                    className={`absolute inset-0 ${letterboxed.some((id) => image.src.includes(`/media/${id}`)) ? 'scale-[1.2]' : ''}`}
                  >
                    <Image
                      src={cloudinaryImage(image.src, cloudinaryTransforms.wall)}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      onError={() => setMissing((sources) => [...sources, image.src])}
                      className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06]"
                    />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span className="absolute bottom-4 right-4 inline-flex size-11 translate-y-3 items-center justify-center rounded-full bg-gold text-coffee opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            </div>
          ))}
        </div>

        {visibleCount < items.length ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="inline-flex h-14 items-center justify-center rounded-sm border border-forest px-8 font-sans text-xs font-bold uppercase tracking-widest text-forest transition-colors duration-500 hover:bg-forest hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Show more photos
            </button>
          </div>
        ) : null}
      </div>

      {openIndex !== null ? (
        <PhotoViewer items={items} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      ) : null}
    </section>
  )
}

function PhotoViewer({
  items,
  index,
  onChange,
  onClose,
}: {
  items: GalleryImage[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<number | null>(null)
  const image = items[index]
  const go = (direction: 1 | -1) => onChange((index + direction + items.length) % items.length)

  const close = () => dialogRef.current?.close()

  // The dialog keeps focus inside, closes on Escape and hands focus back afterwards.
  useEffect(() => {
    const dialog = dialogRef.current
    const { overflow } = document.documentElement.style
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
    }
  }, [])

  const buttonClass =
    'inline-flex size-12 items-center justify-center rounded-full border border-cream/30 bg-black/40 text-cream backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold'

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1)
        if (event.key === 'ArrowLeft') go(-1)
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const moved = event.changedTouches[0].clientX - touchStart.current
        touchStart.current = null
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1)
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-cream backdrop:bg-black/80"
    >
      <button type="button" aria-label="Close photo" onClick={close} className="absolute inset-0 cursor-zoom-out" tabIndex={-1} />
      <div key={image.src} className="viewer-photo pointer-events-none absolute inset-x-0 bottom-20 top-20 md:inset-x-24 md:bottom-16 md:top-16">
        <Image
          src={cloudinaryImage(image.src, cloudinaryTransforms.full)}
          alt={image.alt}
          fill
          sizes="100vw"
          unoptimized={image.src.includes('res.cloudinary.com')}
          className="object-contain"
        />
      </div>

      <p aria-live="polite" className="absolute left-5 top-6 font-sans text-sm tabular-nums text-cream/75 md:left-8">
        {index + 1} of {items.length}
      </p>
      <button type="button" onClick={close} aria-label="Close" className={`absolute right-4 top-4 md:right-6 ${buttonClass}`}>
        <X className="size-5" />
      </button>
      <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`absolute bottom-4 left-[calc(50%-3.5rem)] md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2 ${buttonClass}`}>
        <ChevronLeft className="size-5" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`absolute bottom-4 right-[calc(50%-3.5rem)] md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2 ${buttonClass}`}>
        <ChevronRight className="size-5" />
      </button>
    </dialog>
  )
}
