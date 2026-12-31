'use client'

import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { useLanguage } from '@/lib/i18n/language'
import {
  type ContactFields,
  type FieldErrors,
  validateContactInquiry,
} from '@/lib/forms/validation'
import { trackSeoEvent } from '@/lib/analytics/events'
import { contactMethods } from '../data/contact-methods'

const inputClass =
  'w-full border-0 border-b border-coffee/30 bg-transparent px-0 py-3 font-sans text-base text-foreground outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-muted-foreground/80 hover:border-coffee/60 focus:border-gold focus:shadow-[0_1px_0_0_var(--gold)] aria-[invalid=true]:border-red-700'

function FieldLabel({ children }: { children: ReactNode }) {
  return <span className="block font-sans text-sm font-semibold text-foreground">{children}</span>
}

/** Choices shown as buttons: one tap instead of opening a list. */
function Choices({
  legend,
  name,
  options,
  type,
}: {
  legend: string
  name: string
  options: readonly string[]
  type: 'checkbox' | 'radio'
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-sans text-sm font-semibold text-foreground">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="relative inline-flex min-h-11 cursor-pointer touch-manipulation items-center rounded-full border border-coffee/25 px-4 font-sans text-sm text-foreground transition-colors duration-300 hover:border-forest has-[:checked]:border-forest has-[:checked]:bg-forest has-[:checked]:text-cream has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold"
          >
            <input name={name} value={option} type={type} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function ContactFormSection({ selectedTour }: { selectedTour?: string }) {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors<ContactFields>>({})
  const [renderedAt, setRenderedAt] = useState(() => Date.now())

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'loading') return
    const form = event.currentTarget
    setStatus('loading')
    setMessage('')
    setErrors({})
    trackSeoEvent('contact_submit_started', {
      route: '/contact',
      ctaLocation: 'contact_form',
    })

    const formData = new FormData(form)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const preferredMonth = String(formData.get('preferredMonth') || '').trim()
    const userMessage = String(formData.get('message') || '').trim()
    const honeypot = String(formData.get('companyWebsite') || '')
    const validation = validateContactInquiry({
      name,
      email,
      phone,
      preferredMonth,
      message: userMessage,
      honeypot,
      elapsedMs: Date.now() - renderedAt,
    })

    if (!validation.success) {
      setStatus('error')
      setErrors(validation.errors)
      setMessage(validation.errors.form || 'Please fix the highlighted fields.')
      trackSeoEvent('contact_submit_failed', {
        route: '/contact',
        resultCode: validation.errors.form ? 'spam_or_timing' : 'validation_error',
      })
      return
    }

    const selectedStyles = formData.getAll('journeyStyle').join(', ')
    const details = [
      selectedTour ? `Selected tour: ${selectedTour}` : '',
      `${t.contactPage.form.phone}: ${phone || t.contactPage.form.notProvided}`,
      `${t.contactPage.form.month}: ${preferredMonth || t.contactPage.form.notProvided}`,
      `${t.contactPage.form.journeyStyle}: ${selectedStyles || t.contactPage.form.notSelected}`,
      `${t.contactPage.form.travelers}: ${formData.get('travelers') || t.contactPage.form.notSelected}`,
      `${t.contactPage.form.tripLength}: ${formData.get('tripLength') || t.contactPage.form.notSelected}`,
      '',
      userMessage,
    ].join('\n')

    try {
      const response = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message: details }),
      })
      const responseText = await response.text()
      const payload = responseText
        ? (JSON.parse(responseText) as { success?: boolean; message?: string })
        : null

      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || t.contactPage.form.error)
      }

      form.reset()
      setRenderedAt(Date.now())
      setStatus('success')
      setMessage(t.contactPage.form.success)
      trackSeoEvent('contact_submit_success', {
        route: '/contact',
        ctaLocation: 'contact_form_email',
      })
    } catch {
      setStatus('error')
      setMessage(t.contactPage.form.error)
      trackSeoEvent('contact_submit_failed', {
        route: '/contact',
        resultCode: 'server_or_network_error',
      })
    }
  }

  return (
    <section className="relative z-10 pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl sm:px-6 md:px-8">
        <div className="-mt-20 grid overflow-hidden bg-card shadow-[0_40px_90px_-40px_rgba(0,0,0,0.45)] sm:rounded-2xl md:-mt-28 lg:grid-cols-[minmax(0,1fr)_400px]">
        <form onSubmit={handleSubmit} className="relative px-4 py-10 sm:p-10 lg:p-14">
          <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
            {selectedTour ? (
              <div className="rounded-lg bg-gold/15 p-5 md:col-span-2">
                <span className="block font-sans text-sm text-muted-foreground">
                  Selected tour
                </span>
                <span className="mt-1 block font-serif text-xl text-foreground">
                  {selectedTour}
                </span>
              </div>
            ) : null}
            <label>
              <FieldLabel>{t.contactPage.form.fullName}</FieldLabel>
              <input
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
                maxLength={80}
                minLength={2}
                name="name"
                autoComplete="name"
                placeholder={t.contactPage.form.namePlaceholder}
                required
              />
              {errors.name ? (
                <span id="contact-name-error" className="mt-2 block text-sm text-red-700">
                  {errors.name}
                </span>
              ) : null}
            </label>
            <label>
              <FieldLabel>{t.contactPage.form.email}</FieldLabel>
              <input
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                aria-invalid={Boolean(errors.email)}
                className={inputClass}
                maxLength={120}
                name="email"
                autoComplete="email"
                type="email"
                placeholder="you@example.com"
                required
              />
              {errors.email ? (
                <span id="contact-email-error" className="mt-2 block text-sm text-red-700">
                  {errors.email}
                </span>
              ) : null}
            </label>
            <label>
              <FieldLabel>{t.contactPage.form.phone}</FieldLabel>
              <input
                aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass}
                maxLength={40}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 000 000 0000"
              />
              {errors.phone ? (
                <span id="contact-phone-error" className="mt-2 block text-sm text-red-700">
                  {errors.phone}
                </span>
              ) : null}
            </label>
            <label>
              <FieldLabel>{t.contactPage.form.month}</FieldLabel>
              <input
                aria-describedby={errors.preferredMonth ? 'contact-month-error' : undefined}
                aria-invalid={Boolean(errors.preferredMonth)}
                className={inputClass}
                maxLength={80}
                name="preferredMonth"
                placeholder={t.contactPage.form.monthPlaceholder}
              />
              {errors.preferredMonth ? (
                <span id="contact-month-error" className="mt-2 block text-sm text-red-700">
                  {errors.preferredMonth}
                </span>
              ) : null}
            </label>
          </div>

          <label className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
            Company website
            <input
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>

          <div className="mt-10 grid gap-9">
            <Choices
              legend={t.contactPage.form.journeyStyle}
              name="journeyStyle"
              options={t.contactPage.tripStyles}
              type="checkbox"
            />
            <Choices
              legend={t.contactPage.form.travelers}
              name="travelers"
              options={t.contactPage.form.travelerOptions}
              type="radio"
            />
            <Choices
              legend={t.contactPage.form.tripLength}
              name="tripLength"
              options={t.contactPage.form.durationOptions}
              type="radio"
            />
          </div>

          <label className="mt-10 block">
            <FieldLabel>{t.contactPage.form.message}</FieldLabel>
            <textarea
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              aria-invalid={Boolean(errors.message)}
              className={`${inputClass} resize-y`}
              name="message"
              rows={4}
              placeholder={t.contactPage.form.messagePlaceholder}
            />
            {errors.message ? (
              <span id="contact-message-error" className="mt-2 block text-sm text-red-700">
                {errors.message}
              </span>
            ) : null}
          </label>

          {message ? (
            <p
              role={status === 'error' ? 'alert' : 'status'}
              aria-live={status === 'error' ? 'assertive' : 'polite'}
              className={`mt-5 font-sans text-sm ${
                status === 'success' ? 'text-forest' : 'text-red-700'
              }`}
            >
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="group mt-10 inline-flex h-14 w-full items-center justify-center gap-3 rounded-sm bg-forest px-9 font-sans text-xs font-bold uppercase tracking-widest text-cream transition-colors duration-500 hover:bg-gold hover:text-coffee focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:opacity-60 sm:w-auto"
          >
            {status === 'loading' ? t.contactPage.form.sending : t.contactPage.form.submit}
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </button>
        </form>

        <aside className="flex flex-col bg-forest px-4 py-12 text-cream sm:p-10 lg:p-12">
          <h2 className="font-serif text-3xl font-medium leading-tight md:text-4xl">
            {t.contactPage.direct.title}
          </h2>
          <p className="mt-4 font-sans text-base font-light leading-relaxed text-cream/80">
            {t.contactPage.direct.description}
          </p>
          <ul className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
            {contactMethods.map((method) => (
              <li key={method.label}>
                <a
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 py-5 transition-colors duration-300 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                >
                  <method.icon className="size-6 shrink-0 text-gold" />
                  <span className="min-w-0">
                    <span className="block font-sans text-sm text-cream/70">
                      {t.contactPage.direct.methods[
                        method.label as keyof typeof t.contactPage.direct.methods
                      ] ?? method.label}
                    </span>
                    <span className="mt-0.5 block break-words font-sans text-lg leading-snug">
                      {method.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 lg:mt-auto lg:pt-10">
            <h3 className="font-serif text-2xl font-medium">{t.contactPage.direct.responseTitle}</h3>
            <p className="mt-2 font-sans text-base font-light leading-relaxed text-cream/80">
              {t.contactPage.direct.responseText}
            </p>
          </div>
        </aside>
        </div>
      </div>
    </section>
  )
}
