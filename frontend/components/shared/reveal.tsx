'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

const STEP_MS = 110

/**
 * Brings content in once as it scrolls into view. The server sends everything visible;
 * only content still below the screen is hidden, so nothing is lost without JavaScript.
 * `rise` lifts and fades, `curtain` unrolls a photo from the top while it settles.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  effect = 'rise',
}: {
  children: ReactNode
  className?: string
  delay?: number
  effect?: 'rise' | 'curtain'
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    let doneTimer: ReturnType<typeof setTimeout> | undefined
    el.dataset.reveal = 'wait'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        observer.disconnect()
        el.dataset.reveal = 'in'
        // Leave no clipping or transitions behind once it has settled.
        doneTimer = setTimeout(() => delete el.dataset.reveal, 2200 + delay * STEP_MS)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      clearTimeout(doneTimer)
      delete el.dataset.reveal
    }
  }, [delay])

  return (
    <div
      ref={ref}
      className={`${effect === 'curtain' ? 'reveal-curtain ' : ''}${className}`}
      style={{ '--reveal-delay': `${delay * STEP_MS}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
