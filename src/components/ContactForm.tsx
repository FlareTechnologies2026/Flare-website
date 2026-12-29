'use client'

import React, { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { trackEvent } from '@/lib/analytics'

const EMAIL = 'marketing@flaretechnologies.in'
const PHONE = '+91 78991 04311'
const WHATSAPP = 'https://wa.me/917899104311'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export default function ContactForm() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState('')
  const [nameInvalid, setNameInvalid] = useState(false)
  const [emailInvalid, setEmailInvalid] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = formRef.current
    if (!form) return
    const data = Object.fromEntries(new FormData(form).entries())
    const name = String(data.name || '').trim()
    const email = String(data.email || '').trim()
    const service = String(data.service || '')
    const okName = name.length > 0
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    setNameInvalid(!okName)
    setEmailInvalid(!okEmail)
    if (!okName) { nameRef.current?.focus(); return }
    if (!okEmail) { emailRef.current?.focus(); return }
    if (data['bot-field']) return
    setNote('Sending…')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('send failed')
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'contact_form_submit', form_service: service || 'contact' })
      form.reset()
      router.push('/thank-you')
    } catch {
      setNote(`We could not send the form just now. Please email ${EMAIL} or message us on WhatsApp and we will reply within one business day.`)
    }
  }

  return (
    <div className="contact-grid">
      <div className="contact-info">
        <h1>Book a strategy call.</h1>
        <p className="lead">Tell us about your business and what you want to grow. In 30 minutes we will look at your current funnel, tell you plainly where the gaps are, and send a written proposal within two working days.</p>
        <ul className="contact-list">
          <li><span>Email</span><a href={`mailto:${EMAIL}`} onClick={() => trackEvent('click_email', { event_category: 'contact' })}>{EMAIL}</a></li>
          <li><span>Phone</span><a href="tel:+917899104311" onClick={() => trackEvent('click_call', { event_category: 'contact' })}>{PHONE}</a></li>
          <li><span>WhatsApp</span><a href={WHATSAPP} onClick={() => trackEvent('click_whatsapp', { event_category: 'contact' })}>Chat on WhatsApp</a></li>
          <li><span>Location</span><span>Bengaluru, India</span></li>
        </ul>
      </div>
      <div>
        <form
          id="contact-form"
          ref={formRef}
          name="contact"
          method="POST"
          onSubmit={handleSubmit}
          className="contact-form"
        >
          <div style={{ display: 'none' }}>
            <label>Don&apos;t fill this: <input name="bot-field" /></label>
          </div>
          <div className="field">
            <label htmlFor="c-name">Your name</label>
            <input id="c-name" name="name" type="text" placeholder="Adity Singh" required ref={nameRef} aria-invalid={nameInvalid ? 'true' : undefined} />
          </div>
          <div className="field">
            <label htmlFor="c-email">Work email</label>
            <input id="c-email" name="email" type="email" placeholder="adity@company.com" required ref={emailRef} aria-invalid={emailInvalid ? 'true' : undefined} />
          </div>
          <div className="field">
            <label htmlFor="c-company">Company</label>
            <input id="c-company" name="company" type="text" placeholder="Company name" />
          </div>
          <div className="field">
            <label htmlFor="c-service">What are you looking for?</label>
            <select id="c-service" name="service">
              <option value="">Select a service</option>
              <option>B2B Lead Generation</option>
              <option>LinkedIn Outreach</option>
              <option>Paid Ads</option>
              <option>SEO, AEO &amp; GEO</option>
              <option>Social Media</option>
              <option>Sales Consulting</option>
              <option>Custom Development</option>
              <option>Other / Not sure</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="c-msg">Anything else we should know?</label>
            <textarea id="c-msg" name="message" rows={4} placeholder="Tell us about your target market, what you have tried, or what you want to achieve." />
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg">Send request</button>
          {note && <p id="form-note" className="form-note">{note}</p>}
        </form>
      </div>
    </div>
  )
}
