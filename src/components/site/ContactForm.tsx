'use client'

import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contact } from '@/content'
import { inquirySchema, topics, type Inquiry } from '@/lib/inquiry'

export default function ContactForm() {
  const [sent, setSent] = useState<Inquiry | null>(null)
  const [failed, setFailed] = useState(false)
  const result = useRef<HTMLDivElement>(null)
  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: '', email: '', phone: '', inquiryType: '', message: '' },
  })

  const send = async (inquiry: Inquiry) => {
    setFailed(false)
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      })
      if (!res.ok) throw new Error()
      reset()
      setSent(inquiry)
    } catch {
      setFailed(true)
    }
  }

  // On a phone the result can land below the screen, so bring it into view.
  useEffect(() => {
    if (!sent && !failed) return
    result.current?.focus({ preventScroll: true })
    result.current?.scrollIntoView({ block: 'center' })
  }, [sent, failed])

  const field = (name: keyof Inquiry) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...register(name),
  })
  const error = (name: keyof Inquiry) =>
    errors[name] && (
      <p className="field-error" id={`${name}-error`}>{errors[name]?.message}</p>
    )

  if (sent)
    return (
      <div className="form-sent" ref={result} tabIndex={-1}>
        <p className="form-sent-title">Message sent.</p>
        <p>Thank you, {sent.name}. We’ll reply to {sent.email}.</p>
        <p>In a hurry? Call or WhatsApp <a href={contact.phoneLink}>{contact.phone}</a>.</p>
        <button
          type="button"
          onClick={() => {
            setSent(null)
            requestAnimationFrame(() => setFocus('name'))
          }}
        >
          Send another message
        </button>
      </div>
    )

  return (
    <form className="contact-form" onSubmit={handleSubmit(send)} noValidate>
      <div>
        <label htmlFor="name">Name</label>
        <input type="text" autoComplete="name" {...field('name')} />
        {error('name')}
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input type="email" autoComplete="email" {...field('email')} />
        {error('email')}
      </div>
      <div>
        <label htmlFor="phone">Phone (optional)</label>
        <input type="tel" autoComplete="tel" {...field('phone')} />
        {error('phone')}
      </div>
      <div>
        <label htmlFor="inquiryType">What is it about?</label>
        <select {...field('inquiryType')}>
          <option value="">Choose one</option>
          {Object.entries(topics).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {error('inquiryType')}
      </div>
      <div className="wide">
        <label htmlFor="message">Message</label>
        <textarea rows={4} {...field('message')} />
        {error('message')}
      </div>
      <div className="wide">
        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </button>
        {failed && (
          <div className="form-failed" ref={result} tabIndex={-1}>
            <p>That didn’t send. Your message is still here, so please try again, or call <a href={contact.phoneLink} className="whitespace-nowrap">{contact.phone}</a>.</p>
          </div>
        )}
      </div>
    </form>
  )
}
