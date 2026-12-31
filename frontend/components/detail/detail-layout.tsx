import type { ReactNode } from 'react'

/**
 * Main text beside a card that stays in view while reading. On phones the card
 * comes after the introduction, before the long day-by-day part.
 */
export function DetailLayout({
  intro,
  card,
  children,
}: {
  intro: ReactNode
  card: ReactNode
  children: ReactNode
}) {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-12 px-6 md:px-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_1fr]">
        <div className="min-w-0 space-y-12">{intro}</div>
        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-28">{card}</div>
        </aside>
        <div className="min-w-0 space-y-14 md:space-y-16">{children}</div>
      </div>
    </section>
  )
}

export function DetailHeading({ children, note, action }: { children: ReactNode; note?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <h2 className="text-balance font-serif text-3xl font-medium leading-tight text-foreground md:text-4xl">
          {children}
        </h2>
        {note ? (
          <p className="mt-2 max-w-xl font-sans text-base font-light leading-relaxed text-muted-foreground">{note}</p>
        ) : null}
      </div>
      {action}
    </div>
  )
}
