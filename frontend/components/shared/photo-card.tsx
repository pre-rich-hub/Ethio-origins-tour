import Image from '@/components/shared/site-image'
import Link from 'next/link'
import { ArrowRight, Clock } from 'lucide-react'
import { Reveal } from '@/components/shared/reveal'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'

/** The photo card used for tours on the homepage and for every destination. */
export function PhotoCard({
  href,
  ariaLabel,
  onClick,
  image,
  imageAlt,
  badge,
  title,
  detail,
  note,
  description,
  delay = 0,
}: {
  href: string
  ariaLabel: string
  onClick?: () => void
  image?: string
  imageAlt: string
  badge?: string
  title: string
  detail: string
  /** Always visible, for example the price. */
  note?: string
  description: string
  delay?: number
}) {
  return (
    <Reveal effect="curtain" delay={delay} className="h-[370px] sm:h-[360px]">
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className="group relative flex size-full cursor-pointer touch-manipulation overflow-hidden rounded-2xl bg-coffee shadow-[0_24px_50px_-28px_rgba(24,55,43,0.55)] transition-[transform,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-30px_rgba(24,55,43,0.75)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <Image
          src={cloudinaryImage(image || '/placeholder.svg', cloudinaryTransforms.card)}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 33vw"
          className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent sm:from-black/80 sm:via-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />
        {badge ? (
          <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1.5 font-sans text-[0.68rem] uppercase tracking-wider text-coffee shadow-sm backdrop-blur-md sm:left-6 sm:top-6 sm:text-xs">
            <Clock className="size-3.5" />
            {badge}
          </span>
        ) : null}

        <div className="absolute inset-x-0 bottom-0 flex items-end gap-5 p-5 text-cream sm:p-7">
          <div className="min-w-0 max-w-lg flex-1">
            <h3 className="line-clamp-3 font-serif text-[1.55rem] font-medium leading-tight text-cream drop-shadow sm:text-2xl">
              {title}
            </h3>
            <p className="mt-2 line-clamp-2 font-sans text-xs uppercase tracking-wider text-gold drop-shadow">
              {detail}
            </p>
            {note ? <p className="mt-2 font-sans text-sm font-semibold text-cream">{note}</p> : null}
            <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-700 ease-out sm:grid-rows-[0fr] sm:opacity-0 sm:group-hover:grid-rows-[1fr] sm:group-hover:opacity-100 sm:group-focus-visible:grid-rows-[1fr] sm:group-focus-visible:opacity-100">
              <p className="overflow-hidden font-sans text-sm font-light leading-relaxed text-cream/86">
                <span className={`mt-3 line-clamp-2 ${note ? 'sm:line-clamp-3' : 'sm:line-clamp-5'}`}>{description}</span>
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
  )
}
