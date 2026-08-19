'use client'

import { useState } from 'react'

export type InquiryField = {
  name: string
  label: string
  type?: 'text' | 'email' | 'tel' | 'date' | 'number' | 'textarea' | 'select'
  required?: boolean
  placeholder?: string
  options?: string[]
  full?: boolean
}

type InquiryFormProps = {
  /** Identifies the form in the delivered email, e.g. "Catering". */
  subject: string
  fields: InquiryField[]
  submitLabel?: string
  /** Shown when delivery is not configured yet. */
  fallbackEmail?: string
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

const inputClasses =
  'w-full bg-chwf-cream border-2 border-chwf-black px-4 py-3 font-sans text-chwf-black placeholder:text-chwf-black/35 focus:outline-none focus:border-chwf-red focus:shadow-[4px_4px_0_0_#E8250D] transition-all'

export default function InquiryForm({
  subject,
  fields,
  submitLabel = 'Send it',
  fallbackEmail = 'hello@chick-in-waffle.com',
}: InquiryFormProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError(null)

    const data = Object.fromEntries(new FormData(event.currentTarget).entries())

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, data }),
      })

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null
        throw new Error(body?.error ?? 'Something went wrong.')
      }

      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'sent') {
    return (
      <div className="border-2 border-chwf-black bg-chwf-yellow p-8 shadow-[6px_6px_0_0_#0D0D0D]">
        <p className="font-script text-chwf-red text-4xl leading-none mb-2 -rotate-2">nice one</p>
        <p className="font-display text-chwf-black uppercase text-2xl leading-none mb-2">
          Message sent
        </p>
        <p className="font-sans text-chwf-black/70 text-sm">
          We read everything. Expect a reply within one business day.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {fields.map((field) => (
        <label
          key={field.name}
          className={`flex flex-col gap-2 ${field.full ? 'sm:col-span-2' : ''}`}
        >
          <span className="font-display text-[11px] uppercase tracking-[3px] text-chwf-black/70">
            {field.label}
            {field.required && <span className="text-chwf-red"> *</span>}
          </span>

          {field.type === 'textarea' ? (
            <textarea
              name={field.name}
              required={field.required}
              placeholder={field.placeholder}
              rows={5}
              className={inputClasses}
            />
          ) : field.type === 'select' ? (
            <select name={field.name} required={field.required} className={inputClasses} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {field.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={field.type ?? 'text'}
              name={field.name}
              required={field.required}
              placeholder={field.placeholder}
              className={inputClasses}
            />
          )}
        </label>
      ))}

      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center justify-center font-display uppercase tracking-widest text-sm bg-chwf-yellow text-chwf-black rounded-full border-2 border-chwf-black px-10 py-4 shadow-[5px_5px_0_0_#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#0D0D0D] disabled:opacity-60 disabled:translate-y-0 cursor-pointer"
        >
          {status === 'sending' ? 'Sending…' : submitLabel}
        </button>

        {status === 'error' && (
          <p className="font-sans text-sm text-chwf-red">
            {error}{' '}
            <a href={`mailto:${fallbackEmail}`} className="underline underline-offset-4">
              Email us instead
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
