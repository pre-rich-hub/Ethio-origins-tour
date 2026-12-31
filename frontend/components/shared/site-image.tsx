'use client'

import Image, { type ImageProps } from 'next/image'
import { cloudinaryLoader, isCloudinaryPhoto } from '@/lib/images/cloudinary-loader'

/** `next/image` for photos that may come from Cloudinary or from the admin's own uploads. */
export default function SiteImage({ alt, ...props }: Omit<ImageProps, 'loader'>) {
  return (
    <Image
      {...props}
      alt={alt}
      loader={isCloudinaryPhoto(props.src) && !props.unoptimized ? cloudinaryLoader : undefined}
    />
  )
}
