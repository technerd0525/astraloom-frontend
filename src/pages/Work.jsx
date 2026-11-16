import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero, SectionHead, usePageTitle } from '../components/ui'
import { caseStudies, categories, industries } from '../data/work'

export function CaseCard({ study }) {
  return (
    <Link to={`/work/${study.slug}`} className="card card--link case-card">
      <div className="case-card__media" style={{ background: study.gradient }}>
        {study.image && <img src={study.image} alt="" loading="lazy" />}
        <span className="tag tag--overlay">{study.label}</span>
      </div>
      <div className="case-card__body">
        {study.client && <p className="case-card__client">{study.client}</p>}
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <span className="card__foot link-arrow">
          Read case study <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}

export default function Work() {
  usePageTitle('Work')
  const [filter, setFilter] = useState('all')
  const used = new Set(caseStudies.map((c) => c.category))
  const filters = categories.filter((c) => c.id === 'all' || used.has(c.id))
  const shown = filter === 'all' ? caseStudies : caseStudies.filter((c) => c.category === filter)

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Real products, shipped and running"
        lead="A selection of projects across web, mobile, AI, and cloud. Each case study explains the problem, what we built, and what changed for the client."
      >
        <div className="chips filter-row" role="group" aria-label="Filter by category">
          {filters.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip chip--button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="container">
          {shown.length > 0 ? (
            <div className="grid grid--3">
              {shown.map((study) => (
                <CaseCard key={study.slug} study={study} />
              ))}
            </div>
          ) : (
            <p className="empty-note">No case studies in this category yet.</p>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Industries" title="Where we build" />
          <ul className="industry-grid">
            {industries.map((name) => (
              <li key={name} className="card industry">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
