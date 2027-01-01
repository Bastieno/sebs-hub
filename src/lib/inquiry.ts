import { z } from 'zod'

export const topics = {
  booking: 'Booking',
  membership: 'Weekly or monthly plans',
  event: 'Private office, training or event',
  partnership: 'Working together',
  story: 'Sharing my story',
  other: 'Something else',
}

// Checked in the form, and again on the server before an email is sent.
export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(50, 'Please use 50 characters or fewer'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^\+?\d{7,16}$/.test(v.replace(/[\s\-()]/g, '')), 'Please enter a valid phone number'),
  inquiryType: z.string().refine((v) => Object.hasOwn(topics, v), 'Please choose one'),
  message: z
    .string()
    .trim()
    .min(10, 'Please write at least 10 characters')
    .max(1000, 'Please use 1,000 characters or fewer'),
})
export type Inquiry = z.infer<typeof inquirySchema>

export function inquiryEmail(inquiry: Inquiry) {
  const topic = topics[inquiry.inquiryType as keyof typeof topics]
  return {
    // Pressing Reply in the inbox writes back to the person who asked.
    reply_to: inquiry.email,
    subject: `Seb's Hub inquiry from ${inquiry.name.replace(/\s+/g, ' ')}: ${topic}`,
    text: [
      inquiry.message,
      '',
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone || 'Not given'}`,
      `About: ${topic}`,
      '',
      'Sent from the contact form on the Seb\'s Hub website. Reply to this email to answer them.',
    ].join('\n'),
  }
}
