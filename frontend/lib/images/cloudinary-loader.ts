import type { ImageLoaderProps } from 'next/image'

const UPLOAD = '/image/upload/'

export const isCloudinaryPhoto = (src: unknown): src is string =>
  typeof src === 'string' && src.startsWith('https://res.cloudinary.com/') && src.includes(UPLOAD)

/**
 * Sends the visitor straight to Cloudinary for the size their screen needs. Going through this
 * site's own image resizer made every photo wait for our small server to download and redo it.
 */
export function cloudinaryLoader({ src, width }: ImageLoaderProps) {
  const [prefix, rest] = src.split(UPLOAD)
  const [first, ...path] = rest.split('/')
  if (!first.includes(',')) return `${prefix}${UPLOAD}f_auto,q_auto:good,w_${width},c_limit/${rest}`

  // Keep the crop shape and quality that `cloudinaryImage` asked for, at the requested width.
  const shapeWidth = Number(first.match(/(?:^|,)w_(\d+)/)?.[1])
  const shapeHeight = Number(first.match(/(?:^|,)h_(\d+)/)?.[1])
  const options = first
    .split(',')
    .filter((option) => !/^[wh]_/.test(option))
    // "lfill" crops like "fill" but never enlarges a small original.
    .map((option) => (option === 'c_fill' ? 'c_lfill' : option))
  const size =
    shapeWidth && shapeHeight
      ? [`w_${width}`, `h_${Math.round((width * shapeHeight) / shapeWidth)}`]
      : [`w_${width}`]
  if (!options.some((option) => option.startsWith('c_'))) size.push('c_limit')

  return `${prefix}${UPLOAD}${[...options, ...size].join(',')}/${path.join('/')}`
}
