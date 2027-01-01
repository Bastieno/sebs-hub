import { inquiryEmail, inquirySchema } from '@/lib/inquiry'

// Emails each inquiry through Resend. Needs RESEND_API_KEY and INQUIRY_TO;
// INQUIRY_FROM is optional. See "Inquiry emails" in the README.
export async function POST(request: Request) {
  const inquiry = inquirySchema.safeParse(await request.json().catch(() => null))
  if (!inquiry.success) return Response.json({ sent: false }, { status: 400 })

  const { RESEND_API_KEY, INQUIRY_TO, INQUIRY_FROM } = process.env
  if (!RESEND_API_KEY || !INQUIRY_TO) {
    console.error('Inquiry not sent: RESEND_API_KEY or INQUIRY_TO is not set')
    return Response.json({ sent: false }, { status: 503 })
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: INQUIRY_FROM || "Seb's Hub website <onboarding@resend.dev>",
        to: INQUIRY_TO,
        ...inquiryEmail(inquiry.data),
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`Resend answered ${res.status}: ${await res.text()}`)
    return Response.json({ sent: true })
  } catch (error) {
    console.error('Inquiry not sent:', error)
    return Response.json({ sent: false }, { status: 502 })
  }
}
