'use client'

import { BedDouble, ChevronDown, Utensils } from 'lucide-react'
import { useId, useState } from 'react'
import { DetailHeading } from './detail-layout'

export type TimelineDay = {
  day: number
  title: string
  paragraphs: string[]
  overnight?: string
  meals?: string
}

/** Every day of a tour as a line of steps that open and close. The text is always on the page for search engines. */
export function DayTimeline({
  days,
  labels,
}: {
  days: TimelineDay[]
  labels: { title: string; note: string; day: string; overnight: string; meals: string; expand: string; collapse: string }
}) {
  const id = useId()
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set([0]))
  const allOpen = open.size === days.length

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current)
      if (!next.delete(index)) next.add(index)
      return next
    })

  return (
    <section id="itinerary" className="scroll-mt-28">
      <DetailHeading
        note={labels.note}
        action={
          days.length > 1 ? (
            <button
              type="button"
              onClick={() => setOpen(new Set(allOpen ? [] : days.map((_, index) => index)))}
              className="min-h-11 font-sans text-sm font-medium text-forest underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold-dark"
            >
              {allOpen ? labels.collapse : labels.expand}
            </button>
          ) : null
        }
      >
        {labels.title}
      </DetailHeading>

      <ol className="relative mt-8 space-y-3 before:absolute before:bottom-8 before:left-5 before:top-8 before:w-px before:bg-gold/40">
        {days.map((item, index) => {
          const isOpen = open.has(index)
          const panel = `${id}-${index}`

          return (
            <li key={index} className="relative pl-14 md:pl-16">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-3.5 grid size-10 place-items-center rounded-full border font-sans text-sm font-medium tabular-nums transition-colors ${
                  isOpen ? 'border-gold bg-gold text-coffee' : 'border-gold/50 bg-background text-forest'
                }`}
              >
                {item.day}
              </span>
              <div
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'border-border bg-card' : 'border-transparent hover:border-border hover:bg-card/60'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold md:px-6"
                  >
                    <span>
                      <span className="block font-sans text-sm text-gold-dark">
                        {labels.day} {item.day}
                      </span>
                      <span className="mt-0.5 block font-serif text-xl font-medium leading-snug text-foreground md:text-2xl">
                        {item.title}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-forest transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={panel}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-6 md:px-6">
                      {item.paragraphs.map((text) => (
                        <p
                          key={text}
                          className="mt-3 max-w-[70ch] font-sans text-base font-light leading-relaxed text-muted-foreground first:mt-0"
                        >
                          {text}
                        </p>
                      ))}
                      {item.overnight || item.meals ? (
                        <ul className="mt-4 flex flex-wrap gap-2 font-sans text-sm text-forest">
                          {item.overnight ? (
                            <li className="flex items-center gap-2 rounded-full bg-stone px-3.5 py-1.5">
                              <BedDouble className="size-4 shrink-0 text-gold-dark" aria-hidden="true" />
                              {labels.overnight}: {item.overnight}
                            </li>
                          ) : null}
                          {item.meals ? (
                            <li className="flex items-center gap-2 rounded-full bg-stone px-3.5 py-1.5">
                              <Utensils className="size-4 shrink-0 text-gold-dark" aria-hidden="true" />
                              {labels.meals}: {item.meals}
                            </li>
                          ) : null}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
