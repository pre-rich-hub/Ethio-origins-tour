'use client'

import { Fragment } from 'react'
import Image from '@/components/shared/site-image'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/seo/breadcrumbs'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

// Uploads whose subject would be cut off by the centred crop: the bird's head is near the top.
const photoFocus: Record<string, string> = {
  'e6d7489a-7a5e-4932-99d0-4877dc223c73': '50% 16%',
}

/** The photo header shared by every tour page and every destination page. */
export function DetailHero({
  image,
  imageAlt,
  breadcrumbs,
  eyebrow,
  title,
  lead,
}: {
  image: string
  imageAlt: string
  breadcrumbs: BreadcrumbItem[]
  eyebrow: string
  title: string
  lead?: string
}) {
  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-coffee text-cream md:min-h-[78svh]">
      <Image
        src={cloudinaryImage(image, cloudinaryTransforms.hero)}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="photo-settle -z-10 object-cover"
        style={{ objectPosition: photoFocus[image.split('/').pop() ?? ''] }}
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-4/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-10 pt-32 md:px-8 md:pb-16 [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]">
        <Breadcrumbs items={breadcrumbs} onPhoto />
        <p className="mt-6 font-sans text-sm font-medium text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
          {/* Keeps words such as "Rock-Hewn" and "Full-Day" on one line. */}
          {title.split(' ').map((word, index) => (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              {word.includes('-') ? <span className="whitespace-nowrap">{word}</span> : word}
            </Fragment>
          ))}
        </h1>
        {lead ? (
          <p className="mt-5 line-clamp-3 max-w-2xl text-pretty font-sans text-base font-light leading-relaxed text-cream/90 md:text-lg">
            {lead}
          </p>
        ) : null}
      </div>
    </section>
  )
}
