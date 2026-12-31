'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/** Lets a photo drift slower than the page. Place it in a relative box with hidden overflow. */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const box = el?.parentElement
    if (!el || !box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const { top, height } = box.getBoundingClientRect()
      // -1 when the box enters from below, 1 when it has left at the top.
      const progress = 1 - (2 * (top + height)) / (window.innerHeight + height)
      el.style.transform = `translate3d(0, ${(progress * 7).toFixed(2)}%, 0)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update()
        window.addEventListener('scroll', onScroll, { passive: true })
      } else {
        window.removeEventListener('scroll', onScroll)
      }
    })
    observer.observe(box)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="absolute inset-x-0 -inset-y-[9%] will-change-transform">
      {children}
    </div>
  )
}
