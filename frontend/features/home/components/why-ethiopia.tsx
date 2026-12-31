'use client'

import { HomePhoto } from '@/components/shared/home-photo'
import { Parallax } from '@/components/shared/parallax'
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
    <section id="about" className="bg-coffee py-14 md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal effect="curtain">
          <div className="relative h-[340px] overflow-hidden rounded-2xl md:h-[460px]">
            <Parallax>
            <HomePhoto
              name="lalibela-guests"
              alt="A guide and a guest beside the rock-hewn Church of Saint George in Lalibela"
              fill
              sizes="(max-width: 1024px) 110vw, 50vw"
              className="object-cover object-[100%_70%]"
            />
            </Parallax>
            <div className="absolute inset-0 bg-gradient-to-t from-coffee/40 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={2}>
          <p className="mb-3 font-sans text-xs uppercase tracking-luxe text-gold">
            {t.why.eyebrow}
          </p>
          <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-cream md:text-5xl">
            {t.why.title}
          </h2>
          <p className="mt-4 max-w-md text-pretty font-sans text-base font-light leading-relaxed text-cream/75">
            {t.why.description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4">
            {translatedFacts.map((f) => (
              <div
                key={f.label}
              >
                <div className="font-serif text-2xl font-medium text-gold md:text-[1.7rem]">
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
