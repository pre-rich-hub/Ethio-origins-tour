'use client'

import Image from '@/components/shared/site-image'
import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'

const storyPhoto =
  'https://res.cloudinary.com/divimnzxa/image/upload/f_auto,q_auto:good,w_1400/v1782422821/IMG-20260125-WA0025_fxc4nh.jpg'

export function BrandStory() {
  const { t } = useLanguage()

  return (
    <section id="philosophy" className="bg-background py-14 md:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12 lg:gap-14">
        <Reveal effect="curtain" className="lg:col-span-5">
          <div className="relative h-[320px] overflow-hidden rounded-2xl bg-stone md:h-[460px]">
            <Image
              src={storyPhoto}
              alt="An Ethio Origins guide with two travelers at the edge of the Ethiopian highlands"
              fill
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <p className="mb-3 font-sans text-xs uppercase tracking-luxe text-gold-dark">
            {t.story.eyebrow}
          </p>
          <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-5xl">
            {t.story.title}
          </h2>
          <div className="mt-5 space-y-4 font-sans text-base font-light leading-relaxed text-muted-foreground">
            <Reveal delay={0.5}>
              <p>
                {t.story.paragraphs[0]}
              </p>
            </Reveal>
            <Reveal delay={1}>
              <p>
                {t.story.paragraphs[1]}
              </p>
            </Reveal>
            <Reveal delay={1.25}>
              <p>
                {t.story.paragraphs[2]}
              </p>
            </Reveal>
            <Reveal delay={1.5}>
              <p className="border-l-2 border-gold pl-5 font-serif text-2xl italic text-foreground">
                &ldquo;{t.story.quote}&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
