import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Checklist, PageHero, SectionHead, usePageTitle } from '../components/ui'
import { engagements, faqs, services, tools } from '../data/services'

export default function Services() {
  usePageTitle('Services')

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering that moves your business forward"
        lead="From a first prototype to a platform with thousands of users, we design, build, and run the software behind your business."
      >
        <div className="btn-row">
          <Link to="/process" className="btn btn--outline">
            See how we work
          </Link>
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="container">
          <div className="grid grid--3">
            {services.map(({ id, icon: Icon, title, description, points }) => (
              <article key={id} id={id} className="card anchor-target">
                <span className="icon-tile">
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Checklist items={points} />
              </article>
            ))}
          </div>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary">
              Start a Project <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Ways to work with us" title="Pick the engagement that fits" />
          <div className="grid grid--3">
            {engagements.map((e) => (
              <article key={e.title} className={`card${e.highlight ? ' card--highlight' : ''}`}>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <p className="card__note">{e.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Technology" title="Tools we use every day" />
          <ul className="chips" aria-label="Technologies">
            {tools.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--flush-top anchor-target" id="faq">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Questions we hear often" />
          <div className="grid grid--3">
            {faqs.map((f) => (
              <article key={f.q} className="card card--compact">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
