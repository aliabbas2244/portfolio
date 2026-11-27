import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { apiUrl, siteConfig } from '../config/site.js'

const emptyForm = {
  firstName: '',
  lastName: '',
  company: '',
  role: '',
  email: '',
  country: '',
  message: '',
  website: '',
}

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const [copied, setCopied] = useState(false)
  const { label, headline, intro, roles } = siteConfig.contact

  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    setStatus('sending')
    setFeedback('')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)

    const payload = {
      name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      company: form.company.trim(),
      role: form.role,
      country: form.country.trim(),
      website: form.website,
    }

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })
      const data = await response.json()
      if (!response.ok || !data.ok) throw new Error(data.message || 'Could not send your message.')

      setStatus('success')
      setFeedback(data.message)
      setForm(emptyForm)
      formRef.current?.reset()
    } catch (error) {
      setStatus('error')
      setFeedback(
        error.name === 'AbortError'
          ? 'Request timed out. Please email me directly.'
          : `${error.message} You can always email me directly.`,
      )
    } finally {
      clearTimeout(timeout)
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="section contact" id="contact" data-theme="white">
      <div className="contact__head">
        <span className="chip">{label}</span>
        <Reveal as="h2" type="lines" lines={headline} className="contact__title" />
        <p>{intro}</p>
        <div className="contact__email">
          <a href={`mailto:${siteConfig.email}`} data-cursor="WRITE">{siteConfig.email}</a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address" data-cursor="COPY">
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
      </div>

      <form className="contact__form" ref={formRef} onSubmit={submit}>
        <div className="contact__row">
          <label>
            <span>First Name</span>
            <input name="firstName" type="text" autoComplete="given-name" placeholder="Ali" value={form.firstName} onChange={update} required maxLength={100} />
          </label>
          <label>
            <span>Last Name</span>
            <input name="lastName" type="text" autoComplete="family-name" placeholder="Abbas" value={form.lastName} onChange={update} required maxLength={100} />
          </label>
        </div>

        <div className="contact__row">
          <label>
            <span>Company Name</span>
            <input name="company" type="text" autoComplete="organization" placeholder="Studio / brand" value={form.company} onChange={update} maxLength={160} />
          </label>
          <label>
            <span>I am a</span>
            <select name="role" value={form.role} onChange={update}>
              <option value="">Select your role</option>
              {roles.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <span className="contact__select-arrow" aria-hidden="true">⌄</span>
          </label>
        </div>

        <div className="contact__row">
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@studio.com" value={form.email} onChange={update} required maxLength={200} />
          </label>
          <label>
            <span>Country</span>
            <input name="country" type="text" autoComplete="country-name" placeholder="Where are you based?" value={form.country} onChange={update} maxLength={80} />
          </label>
        </div>

        <label>
          <span>Message</span>
          <textarea name="message" rows={4} placeholder="Tell me about it..." value={form.message} onChange={update} required maxLength={2000} />
        </label>

        <label className="contact__honeypot" aria-hidden="true">
          <span>Website</span>
          <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
        </label>

        <div className="contact__actions">
          <button className="contact__submit" type="submit" disabled={status === 'sending'} data-cursor="SEND">
            <span>{status === 'sending' ? 'Sending...' : 'Send'}</span>
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </button>
          {feedback && <p className={`contact__status contact__status--${status}`} role="status">{feedback}</p>}
        </div>
      </form>
    </section>
  )
}
