import { useEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'

// Pages that already end with their own call to action, so the shared band would repeat it.
const HIDE_CTA_ON = ['/contact', '/join', '/process']

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-band__inner">
          <div>
            <h2>Ready to build something great?</h2>
            <p>Let's turn your ideas into powerful digital solutions.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/join" className="btn btn--light">
              Join us <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn--light">
              Start a Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useScrollOnNavigate()
  const showCta = !HIDE_CTA_ON.some((p) => pathname.startsWith(p))

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      {showCta ? <CtaBand /> : <div className="cta-spacer" />}
      <Footer />
    </>
  )
}
