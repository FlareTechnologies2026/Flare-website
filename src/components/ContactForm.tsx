'use client'

import { useRef, useState } from 'react'
import { trackEvent } from '@/lib/analytics'

const EMAIL = 'marketing@flaretechnologies.in'
const PHONE_DISPLAY = '+91 78991 04311'
const PHONE_TEL = '+917899104311'
const WHATSAPP = 'https://wa.me/917899104311?text=Hi%20Flare%2C%20I%20want%20to%20discuss%20growth%20for%20my%20company.'
const LINKEDIN = 'https://www.linkedin.com/company/flaretechnologiespvtltd/'
const INSTAGRAM = 'https://www.instagram.com/flare_technologies/'

export default function ContactForm() {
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
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const service = String(data.get('service') || '')
    setNameInvalid(!name)
    setEmailInvalid(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    if (!name) { nameRef.current?.focus(); return }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailRef.current?.focus(); return }
    if (data.get('bot-field')) return
    setNote('Sending…')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json?.error || 'Could not send. Please email us directly.')
      trackEvent('generate_lead', {
        event_category: 'lead',
        event_label: service || 'contact',
        service: service || 'contact',
        method: 'contact_form',
      })
      form.reset()
      window.location.href = '/thank-you'
    } catch (err) {
      setNote(err instanceof Error ? err.message : 'Could not send. Please email us directly.')
    }
  }

  return (
    <div className="contact-grid">
      <div className="contact-info">
        <h2>Talk to Flare</h2>
        <p>Prefer to reach out directly? Use any of these, or send the form and we will reply within one business day.</p>
        <ul className="contact-list">
          <li><span>Email</span><a href={`mailto:${EMAIL}`} onClick={() => trackEvent('click_email', { event_category: 'contact' })}>{EMAIL}</a></li>
          <li><span>Phone</span><a href={`tel:${PHONE_TEL}`} onClick={() => trackEvent('click_call', { event_category: 'contact' })}>{PHONE_DISPLAY}</a></li>
          <li><span>WhatsApp</span><a href={WHATSAPP} onClick={() => trackEvent('click_whatsapp', { event_category: 'contact' })}>Chat on WhatsApp</a></li>
          <li><span>LinkedIn</span><a href={LINKEDIN} rel="noopener">Flare Technologies</a></li>
          <li><span>Instagram</span><a href={INSTAGRAM} rel="noopener">@flare_technologies</a></li>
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
