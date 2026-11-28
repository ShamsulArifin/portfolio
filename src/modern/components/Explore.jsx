import { useState } from 'react'
import { profile, skillGroups, socials } from '../data/site.js'
import { education } from '../data/experience.js'
import ContactForm from './ContactForm.jsx'
import { testimonials } from '../data/testimonials.js'
import { pictureSources } from '../data/images.js'

function Accordion({ id, number, title, children, openId, onToggle }) {
  const open = openId === id
  return (
    <details className="accordion" open={open}>
      <summary onClick={(event) => { event.preventDefault(); onToggle(id) }}>
        <span className="accordion__num">{number}</span>
        <span className="accordion__title">{title}</span>
        <span className="accordion__sign" aria-hidden="true">+</span>
      </summary>
      <div className="accordion__body">{children}</div>
    </details>
  )
}

export default function Explore() {
  const [openId, setOpenId] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      setCopiedEmail(false)
    }
  }

  const shared = { openId, onToggle: toggle }

  return (
    <section className="section explore" id="explore" aria-labelledby="explore-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="section__num">03</span>
          <h2 id="explore-title">EXPLORE FURTHER</h2>
          <span className="section__meta">OPEN WHAT YOU NEED</span>
        </div>

        <Accordion id="skills" number="01" title="SKILLS" {...shared}>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion id="education" number="02" title="EDUCATION" {...shared}>
          <div className="mini-ledger">
            {education.map((item) => (
              <div className="mini-ledger__row" key={item.title}>
                <span>{item.date}</span>
                <span>{item.title}</span>
                <span>{item.org}</span>
              </div>
            ))}
          </div>
        </Accordion>

        <Accordion id="about" number="03" title="ABOUT" {...shared}>
          <div className="about-grid">
            <div>
              <p className="about-text">{profile.about}</p>
              <div className="about-stats">
                <div><strong>6+</strong><span>YEARS WORKING</span></div>
                <div><strong>22</strong><span>PROJECTS INDEXED</span></div>
              </div>
              <a className="external-link" href={profile.cv} download>
                DOWNLOAD CV <span aria-hidden="true">↗</span>
              </a>
              {testimonials.length > 0 && (
                <div className="testimonials">
                  {testimonials.map((item) => (
                    <blockquote key={item.author}>
                      <p>“{item.quote}”</p>
                      <cite>{item.author} — {item.role}</cite>
                    </blockquote>
                  ))}
                </div>
              )}
            </div>
            <picture>
              <source type="image/avif" srcSet={pictureSources('/images/about.webp').avif} sizes="(max-width: 900px) 320px, 25vw" />
              <source type="image/webp" srcSet={pictureSources('/images/about.webp').webp} sizes="(max-width: 900px) 320px, 25vw" />
              <img
                className="about-image"
                src="/images/about.webp"
                alt="Shamsul Arifin"
                width="960"
                height="960"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </Accordion>

        <Accordion id="contact" number="04" title="CONTACT" {...shared}>
          <div className="contact-grid">
            <div className="contact-details">
              <h3>DIRECT LINES</h3>
              <a href={`mailto:${profile.email}`}>{profile.email} ↗</a>
              <button className="text-button" type="button" onClick={copyEmail}>
                {copiedEmail ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
              </button>
              <a href={`https://api.whatsapp.com/send?phone=${profile.whatsapp.replace('+', '')}&text=Hello!`} target="_blank" rel="noopener noreferrer">
                WHATSAPP / {profile.whatsapp} ↗
              </a>
              <a href={`https://${profile.messenger}`} target="_blank" rel="noopener noreferrer">
                MESSENGER / {profile.messenger} ↗
              </a>
              <h3>ELSEWHERE</h3>
              <div className="contact-socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </Accordion>
      </div>
    </section>
  )
}
