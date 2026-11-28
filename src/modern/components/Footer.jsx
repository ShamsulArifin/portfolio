import { profile, socials } from '../data/site.js'
import VisitorCounter from './VisitorCounter.jsx'

export default function Footer({ count }) {
  return (
    <footer className="footer">
      <div className="container footer__inner" data-reveal>
        <div className="footer__brand">{profile.shortName}<span className="brand__mark">*</span></div>
        <div className="footer__links">
          {socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </div>
        <VisitorCounter count={count} />
        <span className="footer__copy">© {new Date().getFullYear()} {profile.name.toUpperCase()}</span>
      </div>
    </footer>
  )
}
