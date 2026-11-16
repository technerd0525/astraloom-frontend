import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../site'
import { services } from '../data/services'

const company = [
  { to: '/about', label: 'About us' },
  { to: '/work', label: 'Our work' },
  { to: '/join', label: 'Join us' },
  { to: '/contact', label: 'Contact' },
]

const resources = [
  { to: '/process', label: 'Our process' },
  { to: '/services#faq', label: 'FAQs' },
  { to: '/privacy', label: 'Privacy policy' },
]

function LinkColumn({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo showTagline={false} />
            <p>Building secure, scalable, and impactful digital solutions for the future.</p>
            {site.socials.length > 0 && (
              <div className="footer-social">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
            <div className="footer-contact">
              <h4>Contact</h4>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              {site.phoneHref ? <a href={site.phoneHref}>{site.phone}</a> : <span>{site.phone}</span>}
              <span>{site.address}</span>
            </div>
          </div>
          <LinkColumn title="Company" links={company} />
          <LinkColumn
            title="Services"
            links={services.map((s) => ({ to: `/services#${s.id}`, label: s.title }))}
          />
          <LinkColumn title="Resources" links={resources} />
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
