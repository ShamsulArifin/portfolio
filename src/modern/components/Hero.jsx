import { useEffect, useState } from 'react'
import { profile } from '../data/site.js'
import { projects } from '../data/projects.js'

export default function Hero() {
  const featured = projects.filter((p) => p.featured).slice(0, 3)
  const [localTime, setLocalTime] = useState('')

  useEffect(() => {
    function update() {
      setLocalTime(new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date()))
    }
    update()
    const timer = window.setInterval(update, 60000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="hero__top" data-reveal>
        <span>PORTFOLIO / INDEX</span>
        <span>{profile.location} — {localTime} BST</span>
      </div>

      <h1 className="hero__title" id="hero-title" aria-label="Shamsul Arifin">
        <span data-reveal>SHAMSUL</span>
        <span data-reveal>ARIFIN<span className="hero__dot">.</span></span>
      </h1>

      <div className="hero__bottom" data-reveal>
        <div className="hero__intro">
          <p>{profile.intro}</p>
          <nav className="hero__ticker" aria-label="Featured projects">
            {featured.map((p) => (
              <a key={p.id} href={`#work-row-${p.id}`}>{p.title}</a>
            ))}
          </nav>
        </div>
        <a className="hero__cta" href="#work">
          VIEW SELECTED WORK <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
