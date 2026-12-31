'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/lib/i18n/language'

const stats = [
  { value: 200, suffix: '+', label: 'Travelers Hosted' },
  { value: 5, suffix: '+', label: 'Curated Experiences' },
  { value: 98, suffix: '%', label: 'Guest Satisfaction' },
  { value: 100, suffix: '%', label: 'Destination Expertise' },
]

const COUNT_MS = 1600

export function TrustStrip() {
  const { t } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  // The real numbers are in the page from the start; they count up once when first seen.
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const elapsed = Math.min(Math.max(now - start, 0) / COUNT_MS, 1)
        setProgress(1 - (1 - elapsed) ** 4)
        if (elapsed < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={ref} id="trust" className="bg-forest py-6 md:py-7">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-cream/15">
        {stats.map((stat, index) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <span className="font-serif text-3xl font-medium leading-none tabular-nums text-gold md:text-4xl">
              {Math.round(stat.value * progress)}
              {stat.suffix}
            </span>
            <span className="mt-1.5 font-sans text-[0.68rem] uppercase tracking-widest text-cream/70 md:text-xs">
              {t.trust[index] ?? stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
