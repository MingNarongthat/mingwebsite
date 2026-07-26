import { NextResponse } from 'next/server'

import { getCMS } from '@/lib/cms'
import { contactSchema } from '@/lib/contact-schema'
import { rateLimit } from '@/lib/rate-limit'
import { SERVER_URL } from '@/lib/seo'

export const dynamic = 'force-dynamic'

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  return fwd?.split(',')[0]?.trim() || 'unknown'
}

export async function POST(req: Request) {
  // Same-origin guard (basic CSRF defense for this mutation, §8).
  const origin = req.headers.get('origin')
  if (origin && new URL(origin).host !== new URL(SERVER_URL).host) {
    return NextResponse.json({ ok: false, error: 'Bad origin' }, { status: 403 })
  }

  const limit = rateLimit(`contact:${clientIp(req)}`, { limit: 5, windowMs: 60_000 })
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } },
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: a filled `website` means a bot. Report success without storing so
  // the bot gets no signal.
  if (
    typeof (body as { website?: unknown })?.website === 'string' &&
    (body as { website: string }).website
  ) {
    return NextResponse.json({ ok: true })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Validation failed', issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const { name, email, subject, message } = parsed.data

  try {
    const payload = await getCMS()
    await payload.create({
      collection: 'contact-messages',
      data: { name, email, subject: subject || undefined, message },
    })

    // Optional email notification — only when SMTP is configured (§4). Without an
    // email adapter Payload logs instead of sending; failures never block the save.
    if (process.env.SMTP_HOST && process.env.CONTACT_TO_EMAIL) {
      try {
        await payload.sendEmail({
          to: process.env.CONTACT_TO_EMAIL,
          subject: `New contact message${subject ? `: ${subject}` : ''}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        })
      } catch (err) {
        payload.logger.error(`[contact] email notify failed: ${String(err)}`)
      }
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] store failed:', err)
    return NextResponse.json({ ok: false, error: 'Could not send message' }, { status: 500 })
  }
}
