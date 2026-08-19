import { NextResponse } from 'next/server'

const INBOX = process.env.CONTACT_INBOX ?? 'hello@chick-in-waffle.com'
const FROM = process.env.CONTACT_FROM ?? 'Chick-in Waffle <website@chick-in-waffle.com>'

type InquiryPayload = {
  subject?: string
  data?: Record<string, string>
}

/**
 * Contact / catering / careers inquiries.
 *
 * Delivery runs through Resend when `RESEND_API_KEY` is set. Without the key
 * the route reports failure instead of pretending the message was delivered,
 * and the form falls back to a mailto link.
 */
export async function POST(request: Request) {
  let payload: InquiryPayload

  try {
    payload = (await request.json()) as InquiryPayload
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const subject = payload.subject?.trim()
  const data = payload.data

  if (!subject || !data || Object.keys(data).length === 0) {
    return NextResponse.json({ error: 'Missing form data.' }, { status: 400 })
  }

  // Honeypot — bots fill hidden fields, humans do not.
  if (data.company) {
    return NextResponse.json({ ok: true })
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.warn('[inquiry] RESEND_API_KEY is not set — message not delivered:', subject)
    return NextResponse.json(
      { error: 'Email delivery is not configured yet.' },
      { status: 503 },
    )
  }

  const lines = Object.entries(data)
    .filter(([key]) => key !== 'company')
    .map(([key, value]) => `<p><strong>${key}</strong><br>${String(value)}</p>`)
    .join('')

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [INBOX],
      subject: `${subject} inquiry — chick-in-waffle.com`,
      html: `<h2>${subject} inquiry</h2>${lines}`,
    }),
  })

  if (!response.ok) {
    const detail = await response.text()
    console.error('[inquiry] Resend rejected the message:', response.status, detail)
    return NextResponse.json({ error: 'We could not send that right now.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
