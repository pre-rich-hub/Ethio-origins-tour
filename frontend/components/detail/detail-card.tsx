'use client'

import { ArrowRight, type LucideIcon } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { createWhatsAppUrl } from '@/lib/whatsapp'

/** The planning card beside the text: price or invitation, key facts, and two ways to ask. */
export function DetailCard({
  label,
  title,
  note,
  facts,
  action,
  whatsApp,
  footnote,
}: {
  label?: string
  title: string
  note: string
  facts: { icon: LucideIcon; label: string; value: string }[]
  action: { label: string; href: string; onClick?: () => void }
  whatsApp: { label: string; message: string }
  footnote?: string
}) {
  return (
    <div className="rounded-2xl bg-coffee p-6 text-cream shadow-[0_30px_60px_-32px_rgba(24,55,43,0.8)] md:p-7">
      {label ? <p className="font-sans text-sm text-cream/70">{label}</p> : null}
      <p className="mt-1 font-serif text-3xl font-medium leading-tight text-gold">{title}</p>
      <p className="mt-2 font-sans text-sm font-light leading-relaxed text-cream/75">{note}</p>

      <dl className="mt-6 space-y-4 border-t border-cream/15 pt-6">
        {facts.map(({ icon: Icon, label: name, value }) => (
          <div key={name} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <dt className="font-sans text-xs text-cream/65">{name}</dt>
              <dd className="mt-0.5 font-sans text-base leading-snug text-cream">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <a
        href={action.href}
        onClick={action.onClick}
        className="group mt-7 flex min-h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-gold px-5 py-3.5 text-center font-sans text-base font-medium text-coffee transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {action.label}
        <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </a>
      <a
        href={createWhatsAppUrl(whatsApp.message)}
        target="_blank"
        rel="noreferrer"
        className="mt-3 flex min-h-13 w-full items-center justify-center gap-2.5 rounded-lg border border-cream/30 px-5 py-3.5 text-center font-sans text-base font-medium text-cream transition-colors hover:border-cream hover:bg-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        {whatsApp.label}
      </a>
      {footnote ? (
        <p className="mt-5 font-sans text-xs font-light leading-relaxed text-cream/65">{footnote}</p>
      ) : null}
    </div>
  )
}
