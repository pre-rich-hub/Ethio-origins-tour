'use client'

import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'

const stats = [
  { value: '200+', label: 'Travelers Hosted' },
  { value: '5+', label: 'Curated Experiences' },
  { value: '98%', label: 'Guest Satisfaction' },
  { value: '100%', label: 'Destination Expertise' },
]

export function TrustStrip() {
  const { t } = useLanguage()
  const translatedStats = stats.map((stat, index) => ({
    ...stat,
    label: t.trust[index] ?? stat.label,
  }))

  return (
    <section id="trust" className="bg-forest py-6 md:py-7">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-6 lg:grid-cols-4">
        {translatedStats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i}
            className="flex flex-col items-center text-center"
          >
            <span className="font-serif text-3xl font-medium leading-none text-gold md:text-4xl">
              {s.value}
            </span>
            <span className="mt-1.5 font-sans text-[0.68rem] uppercase tracking-widest text-cream/70 md:text-xs">
              {s.label}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
