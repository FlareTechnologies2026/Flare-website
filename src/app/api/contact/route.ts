import { NextRequest, NextResponse } from 'next/server'

const TO = process.env.CONTACT_TO || 'marketing@flaretechnologies.in'
const FROM = process.env.CONTACT_FROM || 'Flare Website <onboarding@resend.dev>'

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const rateLimitHits = new Map<string, number[]>()

function isRateLimited(req: NextRequest): boolean {
  const forwardedFor = req.headers.get('x-forwarded-for')
  const ip =
    forwardedFor?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    req.headers.get('cf-connecting-ip') ||
    'unknown'
  const now = Date.now()
  const hits = (rateLimitHits.get(ip) || []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  )
  hits.push(now)
  rateLimitHits.set(ip, hits)
  return hits.length > RATE_LIMIT_MAX
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  if (isRateLimited(req)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 },
    )
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot: bots fill this hidden field. Pretend success and drop it.
  if (clean(body['bot-field'], 100)) return NextResponse.json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const company = clean(body.company, 160)
  const service = clean(body.service, 120)
  const message = clean(body.message, 4000)

  // Silently drop link-heavy spam submissions.
  const linkCount = (`${name} ${company} ${message}`.match(/https?:\/\/|www\./gi) || []).length
  if (linkCount > 3) return NextResponse.json({ ok: true })

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: 'Name and a valid email are required' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('contact: RESEND_API_KEY is not set')
    return NextResponse.json({ error: 'Email is not configured' }, { status: 500 })
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Email', email],
    ['Company', company || '—'],
    ['Looking for', service || '—'],
    ['Message', message || '—'],
  ]
  const html = rows
    .map(([k, v]) => `<p><strong>${k}:</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`)
    .join('')
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: email,
      subject: `New strategy call request: ${name}${company ? ` (${company})` : ''}`,
      html,
      text,
    }),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    console.error('contact: Resend error', res.status, detail)
    return NextResponse.json({ error: 'Could not send right now' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
