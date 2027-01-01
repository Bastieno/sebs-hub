'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contact } from '@/content'
import { inquirySchema, topics, type Inquiry } from '@/lib/inquiry'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: '', email: '', phone: '', inquiryType: '', message: '' },
  })

  const send = async (inquiry: Inquiry) => {
    setStatus('idle')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
      reset()
    } catch {
      setStatus('failed')
    }
  }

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
        <p role="status" className="form-status">
          {status === 'sent' && 'Message sent. We’ll get back to you soon.'}
          {status === 'failed' && `That didn’t send. Please try again, or call ${contact.phone}.`}
        </p>
      </div>
    </form>
  )
}
