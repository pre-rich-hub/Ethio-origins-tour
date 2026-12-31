import { Check, X } from 'lucide-react'

export function HighlightsCard({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null

  return (
    <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
      <h2 className="font-serif text-2xl font-medium text-foreground md:text-3xl">{title}</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 font-sans text-base font-light leading-relaxed text-foreground">
            <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ServiceList({ title, items, included }: { title: string; items: string[]; included: boolean }) {
  if (!items.length) return null
  const Mark = included ? Check : X

  return (
    <div className={`rounded-2xl p-6 md:p-8 ${included ? 'border border-border bg-card' : 'bg-stone'}`}>
      <h2 className="font-serif text-2xl font-medium text-foreground">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 font-sans text-base font-light leading-relaxed text-foreground">
            <Mark
              className={`mt-1 size-4 shrink-0 ${included ? 'text-forest' : 'text-muted-foreground'}`}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
