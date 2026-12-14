import { Link } from 'react-router-dom'

import { navLinks, site } from '../data/site'
import Button from './Button'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>Custom sports apparel, made to order for teams who play in earnest.</p>
          <Button href={site.messenger} variant="light" size="sm">
            Message us
          </Button>
        </div>

        <nav aria-label="Footer" className="footer__col">
          <h2 className="eyebrow">Pages</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="eyebrow">Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
            <li>{site.hours}</li>
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="eyebrow">Follow</h2>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__base">
        <p>© {YEAR} {site.name}. All rights reserved.</p>
        <p>Made to order.</p>
      </div>
    </footer>
  )
}
