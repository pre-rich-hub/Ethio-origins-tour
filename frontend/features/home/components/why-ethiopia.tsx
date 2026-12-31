'use client'

import { HomePhoto } from '@/components/shared/home-photo'
import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'

const facts = [
  { value: 'Ancient', label: 'History' },
  { value: 'Living', label: 'Cultures' },
  { value: 'Epic', label: 'Landscapes' },
  { value: 'Immersive', label: 'Experiences' },
]

export function WhyEthiopia() {
  const { t } = useLanguage()
  const translatedFacts = facts.map((fact, index) => ({
    value: t.why.facts[index]?.[0] ?? fact.value,
    label: t.why.facts[index]?.[1] ?? fact.label,
  }))

  return (
    <section id="about" className="bg-coffee py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12 lg:gap-14">
        <Reveal effect="curtain" className="lg:col-span-5">
          <div className="relative h-[320px] overflow-hidden rounded-2xl md:h-[460px]">
            <HomePhoto
              name="lalibela-guests"
              alt="A guide and a guest beside the rock-hewn Church of Saint George in Lalibela"
              fill
              sizes="(max-width: 640px) 85vw, (max-width: 1024px) 100vw, 45vw"
              className="object-cover object-[95%_50%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee/40 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={2} className="lg:col-span-7">
          <p className="mb-3 font-sans text-xs uppercase tracking-luxe text-gold">
            {t.why.eyebrow}
          </p>
          <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-cream md:text-5xl">
            {t.why.title}
          </h2>
          <p className="mt-4 max-w-md text-pretty font-sans text-base font-light leading-relaxed text-cream/75">
            {t.why.description}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7">
            {translatedFacts.map((f) => (
              <div
                key={f.label}
              >
                <div className="font-serif text-3xl font-medium text-gold md:text-4xl">
                  {f.value}
                </div>
                <div className="mt-1 font-sans text-xs uppercase tracking-wider text-cream/70">
                  {f.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
