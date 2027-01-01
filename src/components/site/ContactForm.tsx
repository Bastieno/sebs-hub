'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { contact } from '@/content'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name').max(50, 'Please use 50 characters or fewer'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .optional()
    .refine((v) => !v || /^\+?\d{7,16}$/.test(v.replace(/[\s\-()]/g, '')), 'Please enter a valid phone number'),
  inquiryType: z.string().min(1, 'Please choose one'),
  message: z
    .string()
    .min(10, 'Please write at least 10 characters')
    .max(1000, 'Please use 1,000 characters or fewer'),
})
type Fields = z.infer<typeof schema>

// The values on the left are what the EmailJS template receives.
const topics = {
  booking: 'Booking',
  membership: 'Weekly or monthly plans',
  event: 'Private office, training or event',
  partnership: 'Working together',
  story: 'Sharing my story',
  other: 'Something else',
}

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', inquiryType: '', message: '' },
  })

  const send = async (data: Fields) => {
    setStatus('idle')
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        {
          from_name: data.name,
          from_email: data.email,
          phone: data.phone || 'Not provided',
          inquiry_type: data.inquiryType,
          message: data.message,
          to_email: contact.email,
          time: new Date().toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short',
          }),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '',
      )
      setStatus('sent')
      reset()
    } catch {
      setStatus('failed')
    }
  }

  const field = (name: keyof Fields) => ({
    id: name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    ...register(name),
  })
  const error = (name: keyof Fields) =>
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
