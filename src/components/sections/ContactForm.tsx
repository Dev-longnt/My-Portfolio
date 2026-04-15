'use client'

import { useState, type FormEvent } from 'react'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface FormDict {
  name: string
  name_placeholder: string
  email: string
  email_placeholder: string
  phone: string
  phone_placeholder: string
  service: string
  service_placeholder: string
  service_options: string[]
  message: string
  message_placeholder: string
  submit: string
  success: string
}

interface ContactFormProps {
  dict: FormDict
}

export function ContactForm({ dict }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-12 text-center shadow-sm">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-navy-100">
          <svg
            className="h-7 w-7 text-navy-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <p className="font-body text-lg font-medium text-slate-950">
          {dict.success}
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label={dict.name}
          name="name"
          placeholder={dict.name_placeholder}
          required
        />
        <Input
          label={dict.email}
          name="email"
          type="email"
          placeholder={dict.email_placeholder}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label={dict.phone}
          name="phone"
          type="tel"
          placeholder={dict.phone_placeholder}
        />
        {/* Select field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="service"
            className="font-body text-sm font-medium text-slate-800"
          >
            {dict.service}
          </label>
          <select
            id="service"
            name="service"
            defaultValue=""
            required
            className={cn(
              'w-full rounded-md border-[1.5px] border-slate-200 bg-white px-4 py-3 font-body text-slate-950 transition-colors duration-150',
              'focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-100'
            )}
          >
            <option value="" disabled>
              {dict.service_placeholder}
            </option>
            {dict.service_options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Textarea
        label={dict.message}
        name="message"
        placeholder={dict.message_placeholder}
        required
      />

      <Button type="submit" variant="primary" size="lg" isLoading={loading}>
        {dict.submit}
      </Button>
    </form>
  )
}
