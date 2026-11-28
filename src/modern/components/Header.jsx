import { useEffect, useState } from 'react'
import { profile } from '../data/site.js'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('arifin-theme') === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('arifin-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'light' ? '#f8f1e7' : '#0b0b0b'
    )
  }, [theme])

  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className="header">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <div className="header__inner container">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          {profile.shortName}<span className="brand__mark">*</span>
        </a>

        <div className="status" aria-label="Availability">
          <span className="status__dot" aria-hidden="true" />
          <span>AVAILABLE FOR WORK</span>
        </div>

        <nav className="nav" aria-label="Primary">
          <a href="#work">WORK</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#explore">MORE</a>
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${nextTheme} mode`}
            aria-pressed={theme === 'light'}
            onClick={() => setTheme(nextTheme)}
          >
            {theme === 'dark' ? 'LIGHT' : 'DARK'}
          </button>
          <a className="nav__cv" href={profile.cv} download>DOWNLOAD CV ↗</a>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </nav>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile"
        hidden={!menuOpen}
      >
        <a href="#work" onClick={() => setMenuOpen(false)}>01 / WORK</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>02 / EXPERIENCE</a>
        <a href="#explore" onClick={() => setMenuOpen(false)}>03 / MORE</a>
        <a href={profile.cv} download onClick={() => setMenuOpen(false)}>DOWNLOAD CV ↗</a>
      </nav>
    </header>
  )
}
