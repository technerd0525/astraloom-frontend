import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SectionHead, usePageTitle } from '../components/ui'
import HeroBackdrop from '../components/HeroBackdrop'
import { homeServiceIds, services } from '../data/services'

const explore = [
  { title: 'How we work', text: 'Four clear stages from discovery to launch, with regular demos.', to: '/process', link: 'See the process' },
  { title: 'Our work', text: 'Selected projects across web, mobile, AI, and cloud.', to: '/work', link: 'View case studies' },
  { title: 'Meet the team', text: 'The engineers, designers, and strategists behind AstraLoom.', to: '/about', link: 'About us' },
  { title: 'Join us', text: 'Remote roles for developers who want to grow with real client work.', to: '/join', link: 'See open roles', highlight: true },
]

export default function Home() {
  usePageTitle()
  const highlighted = homeServiceIds.map((id) => services.find((s) => s.id === id))

  return (
    <>
      <section className="hero">
        <HeroBackdrop />
        <div className="container">
          <p className="eyebrow">Software development agency · Metro Manila</p>
          <h1 className="h1">
            Transforming Ideas into <span className="text-gradient">Digital Reality</span>
          </h1>
          <p className="lead">
            AstraLoom is a full-cycle IT development agency building scalable, secure, and high-performance
            digital solutions that drive business growth.
          </p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link to="/work" className="btn btn--outline btn--lg">
              View Portfolio
            </Link>
          </div>
          <p className="hero__meta">Web apps · Mobile apps · AI solutions · Cloud &amp; DevOps</p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title="End-to-end digital solutions"
            action={
              <Link to="/services" className="link-arrow">
                All services <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="grid grid--4">
            {highlighted.map(({ id, icon: Icon, title, summary }) => (
              <Link key={id} to={`/services#${id}`} className="card card--link">
                <span className="icon-tile">
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--glow">
        <div className="container">
          <SectionHead title="Get to know AstraLoom" />
          <div className="grid grid--4">
            {explore.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`card card--link${item.highlight ? ' card--highlight' : ''}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card__foot link-arrow">
                  {item.link} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
