import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { HomePhoto } from '@/components/shared/home-photo'
import { Parallax } from '@/components/shared/parallax'
import { Reveal } from '@/components/shared/reveal'

export function GalleryCta() {
  return (
    <section className="relative isolate overflow-hidden bg-coffee py-28 text-cream md:py-40">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Parallax>
          <HomePhoto name="lake-assale" alt="" fill sizes="100vw" className="object-cover" />
        </Parallax>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,55,43,0.88),rgba(24,55,43,0.45)_60%,rgba(0,0,0,0.15))]" />
      </div>
      <Reveal className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-16">
        <h2 className="max-w-2xl text-balance font-serif text-4xl font-medium leading-tight md:text-6xl">
          See a place you want to experience in person?
        </h2>
        <Link
          href="/contact"
          className="group mt-9 inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-gold px-8 font-sans text-xs font-bold uppercase tracking-widest text-coffee transition-colors duration-500 hover:bg-cream"
        >
          Design My Journey
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
        </Link>
      </Reveal>
    </section>
  )
}
