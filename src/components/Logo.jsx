import { Link } from 'react-router-dom'
import { site } from '../site'

export default function Logo({ showTagline = true }) {
  return (
    <Link to="/" className="brand" aria-label={`${site.name} home`}>
      <img className="brand__mark" src="/brand/logo-mark.png" alt="" width="44" height="35" />
      <span>
        <span className="brand__name">{site.name}</span>
        {showTagline && <span className="brand__tag">{site.tagline}</span>}
      </span>
    </Link>
  )
}
