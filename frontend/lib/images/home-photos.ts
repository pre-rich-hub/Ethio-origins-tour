import type { ImageLoaderProps } from 'next/image'

// Photos in public/images/home are stored ready-made as `<name>-<width>.webp`,
// so the server never has to resize them.
const LARGE_WIDTHS = [828, 1280, 1920, 2560]
const SMALL_WIDTHS = [828, 1280]
const smallPhotos = ['timkat', 'addis-ababa', 'harar', 'gondar', 'gondar-castle']

export function homePhotoLoader({ src, width }: ImageLoaderProps) {
  const name = src.slice(src.lastIndexOf('/') + 1).replace(/\.webp$/, '')
  const widths = smallPhotos.includes(name) ? SMALL_WIDTHS : LARGE_WIDTHS
  const best = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1]

  return `/images/home/${name}-${best}.webp`
}
