import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Clock, Users } from 'lucide-react'
import { usePageTitle } from '../components/ui'
import { caseStudies } from '../data/work'
import { CaseCard } from './Work'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies.find((c) => c.slug === slug)
  usePageTitle(study ? study.title : 'Not found')

  if (!study) return <NotFound />

  const more = caseStudies.filter((c) => c.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/work" className="link-arrow back-link">
            <ArrowLeft size={14} /> All work
          </Link>
          <p className="eyebrow">{study.label}</p>
          <h1 className="h1">{study.title}</h1>
          <p className="lead">{study.summary}</p>
          <p className="case-client">{study.client}</p>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <div className="case-banner" style={{ background: study.gradient }}>
            {study.image && <img src={study.image} alt={`${study.title} project`} />}
          </div>
          <div className="case-meta">
            {study.duration && (
              <span className="case-meta__item">
                <Clock size={15} aria-hidden="true" /> {study.duration}
              </span>
            )}
            {study.teamSize && (
              <span className="case-meta__item">
                <Users size={15} aria-hidden="true" /> {study.teamSize} people
              </span>
            )}
            {study.tech?.length > 0 && (
              <ul className="chips case-meta__tech" aria-label="Technologies">
                {study.tech.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            )}
            {study.liveUrl && (
              <a className="link-arrow case-meta__live" href={study.liveUrl} target="_blank" rel="noreferrer">
                View live <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          <div className="case-body">
            <div>
              <h2 className="h3">The problem</h2>
              <p>{study.problem}</p>
            </div>
            <div>
              <h2 className="h3">What we built</h2>
              <p>{study.built}</p>
            </div>
            <div>
              <h2 className="h3">The result</h2>
              <p>{study.result}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="h2 section-title">More work</h2>
          <div className="grid grid--3">
            {more.map((s) => (
              <CaseCard key={s.slug} study={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
