'use client'

import Image, { type ImageProps } from 'next/image'
import { homePhotoLoader } from '@/lib/images/home-photos'

/** A ready-sized photo from public/images/home. A client component, so server pages can use the loader. */
export function HomePhoto({ name, alt, ...props }: Omit<ImageProps, 'src' | 'loader'> & { name: string }) {
  return <Image loader={homePhotoLoader} src={`/images/home/${name}.webp`} alt={alt} {...props} />
}
