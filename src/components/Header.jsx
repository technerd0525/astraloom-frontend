import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { site } from '../site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onJoin = pathname.startsWith('/join')

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />

        <nav className="nav" aria-label="Main">
          {site.nav.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            to="/join"
            className={`btn btn--secondary btn--sm${onJoin ? ' is-current' : ''}`}
            aria-current={onJoin ? 'page' : undefined}
          >
            Join us <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="btn btn--primary btn--sm">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="container" aria-label="Mobile">
            {[...site.nav, { to: '/contact', label: 'Contact' }].map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
            <div className="btn-row">
              <Link to="/join" className="btn btn--secondary">
                Join us <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--primary">
                Start a Project <ArrowRight size={16} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
