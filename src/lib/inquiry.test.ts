import assert from 'node:assert/strict'
import { test } from 'node:test'
import { inquiryEmail, inquirySchema } from './inquiry.ts'

const ada = { name: 'Ada\nObi', email: 'ada@example.com', phone: '', inquiryType: 'booking', message: 'Is there space tomorrow?' }

test('the email can be replied to and says who wrote and why', () => {
  const email = inquiryEmail(inquirySchema.parse(ada))
  assert.equal(email.reply_to, 'ada@example.com')
  assert.equal(email.subject, "Seb's Hub inquiry from Ada Obi: Booking")
  assert.match(email.text, /^Is there space tomorrow\?/)
  assert.match(email.text, /Phone: Not given/)
})

test('unfinished or made-up inquiries are refused', () => {
  for (const wrong of [{ email: 'ada' }, { inquiryType: '' }, { inquiryType: 'toString' }, { message: '          ' }, { phone: 'call me' }, { message: 'a'.repeat(1001) }])
    assert.equal(inquirySchema.safeParse({ ...ada, ...wrong }).success, false, JSON.stringify(wrong).slice(0, 60))
})
