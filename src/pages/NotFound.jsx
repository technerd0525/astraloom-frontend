import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero, usePageTitle } from '../components/ui'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <PageHero
      eyebrow="404"
      title="We couldn't find that page"
      lead="The link may be out of date, or the page may have moved."
    >
      <div className="btn-row">
        <Link to="/" className="btn btn--primary">
          Go to the home page <ArrowRight size={16} />
        </Link>
        <Link to="/contact" className="btn btn--outline">
          Contact us
        </Link>
      </div>
    </PageHero>
  )
}
