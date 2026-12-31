'use client'

import Link from 'next/link'
import { PhotoCard } from '@/components/shared/photo-card'
import { SectionHeading } from '@/components/shared/section-heading'
import { useLanguage } from '@/lib/i18n/language'

export type ExperienceCard = {
  title: string
  slug: string
  image: string
  duration: string
  highlights: string
  description: string
}

export function Experiences({ items }: { items: ExperienceCard[] }) {
  const { t } = useLanguage()

  return (
    <section id="experiences" className="bg-background py-16 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t.experiences.eyebrow}
          title={t.experiences.title}
          description={t.experiences.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {items.map((exp, index) => (
            <PhotoCard
              key={exp.title}
              href={`/tours/${exp.slug}`}
              ariaLabel={`Open dedicated page for ${exp.title}`}
              image={exp.image}
              imageAlt={exp.title}
              badge={exp.duration}
              title={exp.title}
              detail={exp.highlights}
              description={exp.description}
              delay={index % 3}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tours"
            className="inline-flex h-12 w-full max-w-xs items-center justify-center border border-forest px-6 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-forest transition-colors hover:bg-forest hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-14 sm:w-auto sm:max-w-none sm:text-xs sm:tracking-widest"
          >
            {t.experiences.exploreMore}
          </Link>
        </div>
      </div>
    </section>
  )
}
