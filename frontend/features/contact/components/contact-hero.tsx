'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { CSSProperties } from 'react'
import { HomePhoto } from '@/components/shared/home-photo'
import { useLanguage } from '@/lib/i18n/language'

const rise = (delay: number) => ({ '--rise-delay': `${delay}ms` }) as CSSProperties

export function ContactHero() {
  const { t } = useLanguage()

  return (
    <section className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-coffee pb-36 pt-32 text-cream md:min-h-[82svh] md:pb-48">
      <HomePhoto
        name="simien"
        alt="Rock towers of the Simien Mountains"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div className="absolute inset-0 z-0 bg-[linear-gradient(90deg,rgba(18,42,32,0.72)_0%,rgba(18,42,32,0.4)_50%,rgba(0,0,0,0)_85%)]" />
      <div className="absolute inset-x-0 top-0 z-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
        <Link
          href="/"
          className="hero-rise inline-flex items-center gap-2 font-sans text-sm text-cream/80 transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" />
          {t.contactPage.heroBack}
        </Link>
        <h1
          style={rise(120)}
          className="hero-rise mt-7 max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.02] sm:text-6xl md:text-7xl"
        >
          {t.contactPage.title}
        </h1>
        <p
          style={rise(260)}
          className="hero-rise mt-6 max-w-2xl text-pretty font-sans text-base font-light leading-relaxed text-cream/90 md:text-lg"
        >
          {t.contactPage.description}
        </p>
      </div>
    </section>
  )
}
