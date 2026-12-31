'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import Image from '@/components/shared/site-image'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

/** Shows photos full screen, with arrows, swipe and keyboard. */
export function PhotoViewer({
  items,
  index,
  onChange,
  onClose,
}: {
  items: { src: string; alt: string }[]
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
