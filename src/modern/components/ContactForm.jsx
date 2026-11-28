import { useState } from 'react'
import { profile } from '../data/site.js'

export default function ContactForm() {
  const [draft, setDraft] = useState(`mailto:${profile.email}`)
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const project = String(data.get('project') || '').trim()

    const subject = `Portfolio enquiry — ${name}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      'Project / message:',
      project,
    ].join('\n')

    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraft(href)
    setSent(true)
    window.location.href = href
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="cf-name">NAME</label>
        <input id="cf-name" name="name" type="text" placeholder="Your name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">EMAIL</label>
        <input id="cf-email" name="email" type="email" placeholder="you@company.com" required />
      </div>
      <div className="field">
        <label htmlFor="cf-project">PROJECT</label>
        <textarea id="cf-project" name="project" rows="4" placeholder="What do you want to build?" required />
      </div>
      <button className="solid-button" type="submit">WRITE ME ↗</button>
      <p className={`form-status ${sent ? 'success' : ''}`} role="status" aria-live="polite">
        {sent
          ? 'YOUR EMAIL APP SHOULD OPEN WITH THE MESSAGE READY TO SEND.'
          : 'THIS OPENS YOUR EMAIL APP WITH THE MESSAGE PRE-FILLED.'}
      </p>
      <a className="external-link" href={draft}>
        {sent ? 'OPEN EMAIL AGAIN ↗' : 'OPEN EMAIL DIRECTLY ↗'}
      </a>
    </form>
  )
}
