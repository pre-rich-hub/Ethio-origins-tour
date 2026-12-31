'use client'

import Image from 'next/image'
import {
  Compass,
  Handshake,
  MapPinned,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Parallax } from '@/components/shared/parallax'
import { Reveal } from '@/components/shared/reveal'
import { useLanguage } from '@/lib/i18n/language'
import { homePhotoLoader } from '@/lib/images/home-photos'

const features = [
  {
    icon: ShieldCheck,
    stat: '3+',
    title: 'Years of Destination Expertise',
    text: 'Deep regional knowledge shaped by years of planning and guiding journeys across Ethiopia.',
  },
  {
    icon: Compass,
    stat: '100%',
    title: 'Tailor-Made Journeys',
    text: 'Every itinerary is carefully designed around your pace, interests, comfort, and travel style.',
  },
  {
    icon: UserRound,
    stat: 'Expert',
    title: 'Guides Across Ethiopia',
    text: 'Travel with knowledgeable expert guides who bring history, culture, and landscapes to life.',
  },
  {
    icon: Handshake,
    stat: 'Authentic',
    title: 'Cultural Access',
    text: 'Meaningful encounters with communities, traditions, and stories beyond ordinary sightseeing.',
  },
]

export function CustomJourneys() {
  const { t } = useLanguage()
  const translatedFeatures = features.map((feature, index) => ({
    ...feature,
    stat: t.custom.features[index]?.[0] ?? feature.stat,
    title: t.custom.features[index]?.[1] ?? feature.title,
    text: t.custom.features[index]?.[2] ?? feature.text,
  }))

  return (
    <section
      id="responsible-tourism"
      className="relative isolate overflow-hidden bg-coffee py-20 text-cream md:py-28"
    >
      <div className="absolute inset-0 z-0">
        <Parallax>
        <Image
          loader={homePhotoLoader}
          src="/images/home/gondar-castle.webp"
          alt="Stone towers and walls of the royal castle in Gondar"
          fill
          // The section is very tall on phones, so the photo is shown far wider than the screen.
          sizes="(max-width: 768px) 400vw, 100vw"
          className="size-full object-cover object-[70%_40%]"
        />
        </Parallax>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 [text-shadow:0_1px_3px_rgba(0,0,0,0.75),0_0_14px_rgba(0,0,0,0.45)]">
        <Reveal className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-sans text-xs font-bold uppercase tracking-luxe text-[#f2cf63] [text-shadow:0_0_4px_rgba(0,0,0,0.9),0_1px_10px_rgba(0,0,0,0.8)]">
              {t.custom.eyebrow}
            </p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-cream md:text-6xl">
              {t.custom.title}
            </h2>
          </div>

          <p className="max-w-2xl text-pretty font-sans text-lg font-light leading-relaxed text-cream md:text-xl">
            {t.custom.description}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {translatedFeatures.map((f, index) => (
            <Reveal key={f.title} delay={index}>
            <article
              className="group h-full min-h-[310px] rounded-2xl border border-cream/16 bg-forest/70 p-7 backdrop-blur-sm transition-[transform,background-color,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-gold/60 hover:bg-forest/85"
            >
              <div className="flex items-start justify-between gap-5">
                <f.icon className="size-8 text-gold" strokeWidth={1.4} />
                <MapPinned className="size-5 text-cream/30 transition-colors group-hover:text-gold" />
              </div>

              <p className="mt-12 font-serif text-5xl font-medium leading-none text-cream">
                {f.stat}
              </p>
              <h3 className="mt-4 font-serif text-2xl font-medium leading-none text-cream">
                {f.title}
              </h3>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-cream/70">
                {f.text}
              </p>
            </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 border-l border-gold pl-6 md:max-w-3xl">
          <p className="mb-3 font-sans text-xs uppercase tracking-luxe text-gold">
            {t.custom.promiseEyebrow}
          </p>
          <p className="font-serif text-3xl font-medium leading-tight text-cream md:text-4xl">
            {t.custom.promise}
          </p>
        </div>
      </div>
    </section>
  )
}
