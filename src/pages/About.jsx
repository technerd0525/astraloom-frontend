import { Users } from 'lucide-react'
import { PageHero, SectionHead, usePageTitle } from '../components/ui'
import { teamPhoto, values } from '../data/company'
import { site } from '../site'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Built in the Philippines, working with teams worldwide"
        lead="AstraLoom is a software development company in Metro Manila. We build web applications, backend systems, API integrations, and AI solutions for clients who want a dependable engineering partner."
      >
        <div className="grid grid--4 hero-cards">
          {values.map((v) => (
            <article key={v.title} className="card card--compact">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </PageHero>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Meet the team"
            title="The people behind AstraLoom"
            lead="A team of passionate engineers, designers, and strategists building digital excellence."
          />

          {teamPhoto ? (
            <img className="team-photo" src={teamPhoto} alt={`The ${site.name} team`} />
          ) : (
            <div className="team-photo team-photo--placeholder">
              <div>
                <Users size={32} aria-hidden="true" />
                <h3>Team photo</h3>
                <p>Your full-team photo goes here. A wide group shot (about 1200 × 420 px or larger) works best.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card where">
            <div>
              <p className="eyebrow">Where we are</p>
              <h2 className="h3">Metro Manila, Philippines</h2>
              <p>We work remotely with clients across time zones and keep overlap hours that suit your team.</p>
            </div>
            <dl className="info-list">
              <div>
                <dt className="label">Office</dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt className="label">Time zone</dt>
                <dd>{site.timeZone}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
