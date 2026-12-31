'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

export type ExperienceCard = {
  title: string
  slug: string
  image: string
  duration: string
  highlights: string
  description: string
}

// Rows alternate wide and narrow cards on large screens.
const columns = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']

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

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12">
          {items.map((exp, index) => (
            <Reveal
              key={exp.title}
              effect="curtain"
              delay={(index % 2) * 1.5}
              className={`h-[430px] sm:h-[460px] ${columns[index % columns.length]}`}
            >
              <Link
                href={`/tours/${exp.slug}`}
                aria-label={`Open dedicated page for ${exp.title}`}
                className="group relative flex size-full cursor-pointer touch-manipulation overflow-hidden rounded-2xl bg-coffee shadow-[0_24px_50px_-28px_rgba(24,55,43,0.55)] transition-[transform,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(24,55,43,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Image
                  src={cloudinaryImage(exp.image || '/placeholder.svg', cloudinaryTransforms.wide)}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 710px"
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-coffee/18 to-transparent transition-colors duration-500 group-hover:from-black/88 group-hover:via-coffee/28" />
                <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1.5 font-sans text-[0.68rem] uppercase tracking-wider text-coffee shadow-sm backdrop-blur-md sm:left-6 sm:top-6 sm:text-xs">
                  <Clock className="size-3.5" />
                  {exp.duration}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end gap-5 p-5 text-cream sm:p-7">
                  <div className="min-w-0 flex-1">
                  <div className="max-w-lg">
                    <h3 className="font-serif text-[1.55rem] font-medium leading-tight text-cream drop-shadow sm:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs uppercase tracking-wider text-gold drop-shadow">
                      {exp.highlights}
                    </p>
                  </div>

                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-out sm:grid-rows-[0fr] sm:opacity-0 sm:group-hover:grid-rows-[1fr] sm:group-hover:opacity-100 sm:group-focus-visible:grid-rows-[1fr] sm:group-focus-visible:opacity-100">
                    <p className="max-w-lg overflow-hidden font-sans text-sm font-light leading-relaxed text-cream/86">
                      <span className="block pt-3">{exp.description}</span>
                    </p>
                  </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-cream/50 bg-black/15 text-cream backdrop-blur-sm transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-coffee"
                  >
                    <ArrowRight className="size-5 -rotate-45 transition-transform duration-500 ease-out group-hover:rotate-0" />
                  </span>
                </div>
              </Link>
            </Reveal>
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
