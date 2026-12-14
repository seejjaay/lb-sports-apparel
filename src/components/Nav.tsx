import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

import { navLinks } from '../data/site'
import Button from './Button'
import Logo from './Logo'

export default function Nav() {
  // The menu is "open" only for the page it was opened on, so navigating closes it with no effect needed.
  const { pathname } = useLocation()
  const [openAt, setOpenAt] = useState<string | null>(null)
  const open = openAt === pathname
  const setOpen = (v: boolean) => setOpenAt(v ? pathname : null)
  const burger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenAt(null)
        burger.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.classList.remove('menu-open')
    }
  }, [open])

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Logo />

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__cta">
          <Button to="/order" variant="light" size="sm">
            Order now
          </Button>
        </div>

        <button
          ref={burger}
          className="nav__burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-label="Mobile" inert={!open}>
        {navLinks.map((l, i) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} style={{ transitionDelay: `${open ? 120 + i * 60 : 0}ms` }}>
            <small>0{i + 1}</small>
            {l.label}
          </NavLink>
        ))}
        <Button to="/order" variant="light">
          Order now
        </Button>
      </nav>
    </header>
  )
}
