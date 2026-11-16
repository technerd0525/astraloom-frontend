import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Checklist, PageHero, SectionHead, usePageTitle } from '../components/ui'
import { communication, processSteps } from '../data/company'

export default function Process() {
  usePageTitle('Process')

  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="A clear path from idea to launch"
        lead="Four stages, regular demos, and one team that stays with you. You always know what is being built, why, and what comes next."
      />

      <section className="section section--flush-top">
        <div className="container">
          <ol className="steps">
            {processSteps.map((step, i) => (
              <li key={step.title} className="card step">
                <span className="step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <p className="step__timing">Typical timing: {step.timing}</p>
                </div>
                <div>
                  <p className="label">You get</p>
                  <Checklist items={step.gets} />
                </div>
              </li>
            ))}
          </ol>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary">
              Book a discovery call <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we communicate" title="No black box. You see the work." />
          <div className="grid grid--3">
            {communication.map((c) => (
              <article key={c.title} className="card">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--last">
        <div className="container">
          <div className="card callout">
            <div>
              <h2 className="h3">Not sure where to start?</h2>
              <p>
                Tell us what you are trying to achieve. We will suggest the right first step, even if that step is
                small.
              </p>
            </div>
            <Link to="/contact" className="btn btn--primary">
              Talk to us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
