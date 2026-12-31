import type { ImageLoaderProps } from 'next/image'

// Photos in public/images/home are stored ready-made as `<name>-<width>.webp` and `.avif`,
// so the server never has to resize them.
const LARGE_WIDTHS = [828, 1280, 1920, 2560]
const widthsByPhoto: Record<string, number[]> = {
  timkat: [828, 1280],
  'addis-ababa': [828, 1280],
  harar: [828, 1280],
  gondar: [828, 1280],
  'gondar-castle': [828, 1280],
  elephants: [828, 1280, 1536],
  'highland-lake': [828, 1280, 1600],
  'story-guide': [960, 1280],
  // Only small originals exist of these.
  geladas: [736],
  'omo-dancers': [736],
  danakil: [502],
}

const photoWidths = (name: string) => widthsByPhoto[name] ?? LARGE_WIDTHS

export function homePhotoLoader({ src, width }: ImageLoaderProps) {
  const name = src.slice(src.lastIndexOf('/') + 1).replace(/\.webp$/, '')
  const widths = photoWidths(name)
  const best = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1]

  return `/images/home/${name}-${best}.webp`
}

/** The same photo in AVIF, about half the size, for the browsers that can show it. */
export const homePhotoAvifSet = (name: string) =>
  photoWidths(name)
    .map((width) => `/images/home/${name}-${width}.avif ${width}w`)
    .join(', ')
