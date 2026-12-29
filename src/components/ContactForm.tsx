'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { trackEvent } from '@/lib/analytics'

const EMAIL = 'marketing@flaretechnologies.in'
const PHONE_DISPLAY = '+91 78991 04311'
const PHONE_TEL = '+917899104311'
const WHATSAPP = 'https://wa.me/917899104311?text=Hi%20Flare%2C%20I%27d%20like%20to%20discuss%20growth%20for%20my%20company'
const LINKEDIN = 'https://www.linkedin.com/company/flaretechnologiespvtltd/'

export default function ContactForm() {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const [note, setNote] = useState('')
  const [nameInvalid, setNameInvalid] = useState(false)
  const [emailInvalid, setEmailInvalid] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = formRef.current
    if (!form) return
    const data = Object.fromEntries(new FormData(form).entries())
    const name = String(data.name || '').trim()
    const email = String(data.email || '').trim()
    const service = String(data.service || '')
    setNameInvalid(!name)
    setEmailInvalid(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    if (!name) {
      setNote('Please add your name.')
      nameRef.current?.focus()
      return
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNote('Please add a valid work email so we can reply.')
      emailRef.current?.focus()
      return
    }
    setNote('Sending…')
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        trackEvent('generate_lead', {
          event_category: 'lead',
          event_label: service || 'contact',
          service: service || 'contact',
          method: 'contact_form',
        })
        form.reset()
        router.push('/thank-you/')
      } else {
        setNote('Something went wrong. Please email marketing@flaretechnologies.in and we will pick it up from there.')
      }
    } catch {
      setNote('We could not send that just now. Please email marketing@flaretechnologies.in or message us on WhatsApp.')
    }
  }

  return (
    <div className="contact-grid">
      <div className="contact-info">
        <h2>Book a strategy call</h2>
        <p className="lead">Tell us about your business and what you want to grow. In 30 minutes we will look at your current funnel, tell you plainly where the gaps are, and send a written proposal within two working days.</p>
        <ul className="contact-list">
          <li><span>Email</span><a href={`mailto:${EMAIL}`} onClick={() => trackEvent('click_email', { event_category: 'contact' })}>{EMAIL}</a></li>
          <li><span>Phone</span><a href={`tel:${PHONE_TEL}`} onClick={() => trackEvent('click_call', { event_category: 'contact' })}>{PHONE_DISPLAY}</a></li>
          <li><span>WhatsApp</span><a href={WHATSAPP} onClick={() => trackEvent('click_whatsapp', { event_category: 'contact' })}>Chat on WhatsApp</a></li>
          <li><span>LinkedIn</span><a href={LINKEDIN} rel="noopener">Flare Technologies</a></li>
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
            <label htmlFor="c-name">Full name</label>
            <input id="c-name" name="name" type="text" placeholder="Your name" required ref={nameRef} aria-invalid={nameInvalid ? 'true' : undefined} />
          </div>
          <div className="field">
            <label htmlFor="c-email">Work email</label>
            <input id="c-email" name="email" type="email" placeholder="you@company.com" required ref={emailRef} aria-invalid={emailInvalid ? 'true' : undefined} />
          </div>
          <div className="field">
            <label htmlFor="c-company">Company</label>
            <input id="c-company" name="company" type="text" placeholder="Company name" />
          </div>
          <div className="field">
            <label htmlFor="c-service">What do you need?</label>
            <select id="c-service" name="service">
              <option value="">Select a service</option>
              <option>Lead Generation</option>
              <option>LinkedIn Outreach</option>
              <option>SEO / AEO / GEO</option>
              <option>Paid Ads (Meta &amp; Google)</option>
              <option>Full Growth Team</option>
              <option>Other</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="c-msg">Message</label>
            <textarea id="c-msg" name="message" rows={4} placeholder="Tell us about your target market, current pipeline and what success looks like." />
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg">Send request</button>
          {note && <p id="form-note" className="form-note">{note}</p>}
        </form>
      </div>
    </div>
  )
}
