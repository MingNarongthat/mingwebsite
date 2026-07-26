'use client'

import { useState } from 'react'
import { useForm, type Resolver } from 'react-hook-form'

import { contactSchema, type ContactInput } from '@/lib/contact-schema'

// Small Zod resolver so we don't pull in @hookform/resolvers for one form.
const zodResolver: Resolver<ContactInput> = (values) => {
  const result = contactSchema.safeParse(values)
  if (result.success) return { values: result.data, errors: {} }
  const errors: Record<string, { type: string; message: string }> = {}
  for (const issue of result.error.issues) {
    const key = issue.path[0]
    if (typeof key === 'string' && !errors[key])
      errors[key] = { type: 'zod', message: issue.message }
  }
  return { values: {}, errors: errors as never }
}

const fieldClass =
  'w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-fg focus-visible:border-accent'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver })

  const onSubmit = async (data: ContactInput) => {
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('request failed')
      setStatus('sent')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-lg border border-border bg-surface p-6 text-center">
        <p className="font-semibold text-fg">Thanks — your message is on its way.</p>
        <p className="mt-1 text-sm text-muted">I&rsquo;ll get back to you soon.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      {/* Honeypot: hidden from users, tempting to bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <Field id="name" label="Name" error={errors.name?.message}>
        <input
          id="name"
          className={fieldClass}
          {...register('name')}
          aria-describedby="name-error"
        />
      </Field>

      <Field id="email" label="Email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          className={fieldClass}
          {...register('email')}
          aria-describedby="email-error"
        />
      </Field>

      <Field id="subject" label="Subject (optional)" error={errors.subject?.message}>
        <input id="subject" className={fieldClass} {...register('subject')} />
      </Field>

      <Field id="message" label="Message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={6}
          className={fieldClass}
          {...register('message')}
          aria-describedby="message-error"
        />
      </Field>

      {status === 'error' && (
        <p role="alert" className="text-sm text-danger">
          Something went wrong. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-accent px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <p className="text-xs text-muted">
        Your message is stored securely and only used to reply. No newsletter, no sharing.
      </p>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      <span
        id={`${id}-error`}
        className="min-h-4 text-xs text-danger"
        role={error ? 'alert' : undefined}
      >
        {error}
      </span>
    </div>
  )
}
