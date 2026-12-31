'use client'

import Image, { type ImageProps } from 'next/image'
import { homePhotoAvifSet, homePhotoLoader } from '@/lib/images/home-photos'

type HomePhotoProps = Omit<ImageProps, 'src' | 'loader' | 'priority'> & {
  name: string
  /** Load at once, for a photo that is visible as soon as the page opens. */
  priority?: boolean
  /** Screens that get `<name>-phone`, a tall slice of the photo, instead of the wide one. */
  phoneMedia?: string
}

/** A ready-sized photo from public/images/home. A client component, so server pages can use the loader. */
export function HomePhoto({ name, alt, priority, phoneMedia, sizes, ...props }: HomePhotoProps) {
  return (
    <picture>
      {phoneMedia ? (
        <>
          <source media={phoneMedia} type="image/avif" srcSet={`/images/home/${name}-phone.avif`} />
          <source media={phoneMedia} type="image/webp" srcSet={`/images/home/${name}-phone.webp`} />
        </>
      ) : null}
      <source type="image/avif" srcSet={homePhotoAvifSet(name)} sizes={sizes} />
      {/* No `priority` on the image itself: it would also download the WebP copy. */}
      <Image
        {...props}
        {...(priority ? { loading: 'eager' as const, fetchPriority: 'high' as const } : {})}
        loader={homePhotoLoader}
        src={`/images/home/${name}.webp`}
        alt={alt}
        sizes={sizes}
      />
    </picture>
  )
}
