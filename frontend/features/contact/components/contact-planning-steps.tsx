'use client'

import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'
import { planningSteps } from '../data/planning-steps'

export function ContactPlanningSteps() {
  const { t } = useLanguage()

  return (
    <section className="bg-stone py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            {t.contactPage.planning.title}
          </h2>
        </Reveal>
        <ol className="ml-6 mt-12 grid md:ml-0 md:mt-16 md:grid-cols-3">
          {planningSteps.map((step, index) => {
            const translatedStep = t.contactPage.planning.steps[index]

            return (
              <li
                key={step.title}
                className="relative border-l border-gold/60 pb-12 pl-10 last:pb-0 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-12 md:pt-12"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-0 flex size-12 items-center justify-center rounded-full bg-gold font-serif text-2xl leading-none text-coffee md:-top-6 md:left-0"
                >
                  {index + 1}
                </span>
                <Reveal delay={index}>
                  <h3 className="pt-1.5 font-serif text-3xl font-medium leading-tight text-foreground">
                    {translatedStep?.[0] ?? step.title}
                  </h3>
                  <p className="mt-3 max-w-sm font-sans text-base font-light leading-relaxed text-muted-foreground">
                    {translatedStep?.[1] ?? step.text}
                  </p>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
