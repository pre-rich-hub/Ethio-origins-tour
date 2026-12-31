'use client'

import { useState } from 'react'
import Image from '@/components/shared/site-image'
import { PhotoViewer } from '@/components/shared/photo-viewer'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

const SHOWN = 5
/** Where each photo sits in the four-column grid, by how many are shown. */
const layouts: Record<number, string[]> = {
  2: ['md:col-span-2 md:row-span-2', 'md:col-span-2 md:row-span-2'],
  3: ['md:col-span-2 md:row-span-2', 'md:col-span-2', 'md:col-span-2'],
  4: ['md:col-span-2 md:row-span-2', 'md:col-span-2', '', ''],
  5: ['md:col-span-2 md:row-span-2', '', '', '', ''],
}

export function PhotoMosaic({ title, count, photos: allPhotos }: { title: string; count: string; photos: { src: string; alt: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  // An upload that no longer exists on the server is left out instead of leaving a hole.
  const [missing, setMissing] = useState<string[]>([])
  const photos = allPhotos.filter((photo) => !missing.includes(photo.src))
  const shown = photos.slice(0, SHOWN)
  const layout = layouts[shown.length]
  if (!layout) return null
  const hidden = photos.length - shown.length

  return (
    <section className="bg-card py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="max-w-3xl text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
            {title}
          </h2>
          <p className="font-sans text-sm text-muted-foreground">
            {photos.length} {count}
          </p>
        </div>
        <div className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 md:gap-4">
          {shown.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`${photo.alt}, open full size`}
              className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                index === 0 ? 'col-span-2 row-span-2 sm:row-span-1' : shown.length % 2 === 0 && index === shown.length - 1 ? 'col-span-2 md:col-span-1' : ''
              } ${layout[index]}`}
            >
              <Image
                src={cloudinaryImage(photo.src, cloudinaryTransforms.gallery)}
                alt={photo.alt}
                fill
                onError={() => setMissing((current) => [...current, photo.src])}
                sizes={index === 0 ? '(max-width: 768px) 80vw, 45vw' : '(max-width: 768px) 45vw, 30vw'}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
              {hidden > 0 && index === shown.length - 1 ? (
                <span className="absolute inset-0 grid place-items-center bg-black/50 font-serif text-3xl text-cream">
                  +{hidden}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
      {openIndex !== null ? (
        <PhotoViewer items={photos} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      ) : null}
    </section>
  )
}
