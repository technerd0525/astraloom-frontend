import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageHero, SectionHead, usePageTitle } from '../components/ui'
import ApplicationForm from '../components/ApplicationForm'
import { getDepartments, getJobs } from '../api/client'
import { useAsync } from '../hooks/useAsync'
import { employmentTypeLabels, hiringSteps, jobTags, perks, postedLabel } from '../data/careers'

function postingText(job) {
  const text = (job.summary || job.description || '').replace(/\s+/g, ' ').trim()
  if (text.length <= 240) return text
  return `${text.slice(0, 237)}…`
}

function useDebounced(value, ms = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), ms)
    return () => clearTimeout(timer)
  }, [value, ms])
  return debounced
}

function OpenRoles() {
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [employmentType, setEmploymentType] = useState('')
  const [workplace, setWorkplace] = useState('')
  const q = useDebounced(search.trim())
  const departments = useAsync(() => getDepartments(), [])
  const { data: jobs, error, loading, reload } = useAsync(
    () =>
      getJobs({
        q,
        department,
        employmentType,
        remote: workplace === 'remote' ? 'true' : workplace === 'onsite' ? 'false' : undefined,
      }),
    [q, department, employmentType, workplace],
  )

  const filters = (
    <div className="role-filters">
      <input
        className="input"
        type="search"
        placeholder="Search roles"
        aria-label="Search roles"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select className="input" aria-label="Department" value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option value="">All departments</option>
        {(departments.data || []).map((item) => (
          <option key={item.id} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
      <select className="input" aria-label="Employment type" value={employmentType} onChange={(e) => setEmploymentType(e.target.value)}>
        <option value="">All types</option>
        {Object.entries(employmentTypeLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <select className="input" aria-label="Workplace" value={workplace} onChange={(e) => setWorkplace(e.target.value)}>
        <option value="">Remote and on-site</option>
        <option value="remote">Remote</option>
        <option value="onsite">On-site</option>
      </select>
    </div>
  )

  if (loading && !jobs) {
    return (
      <>
        {filters}
        <p className="muted-note" role="status">
          Loading open roles…
        </p>
      </>
    )
  }

  if (error) {
    return (
      <>
        {filters}
        <div className="card role role--muted">
          <div>
            <h3>We couldn't load our open roles</h3>
            <p>Please try again in a moment, or send an open application below.</p>
          </div>
          <button type="button" className="btn btn--outline" onClick={reload}>
            Try again
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      {filters}
      {jobs.length === 0 && (
        <p className="muted-note">There are no open roles right now, but we still want to hear from you.</p>
      )}
      {jobs.map((job, i) => (
        <article key={job.id} className="card role">
          <div>
            <h3>{job.title}</h3>
            {postedLabel(job) && <p className="role__date">Posted {postedLabel(job)}</p>}
            <ul className="tags">
              {jobTags(job).map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
            {postingText(job) && <p>{postingText(job)}</p>}
            {job.salaryRange && <p className="role__salary">{job.salaryRange}</p>}
          </div>
          <Link to={`/join/${job.slug}`} className={`btn ${i === 0 ? 'btn--primary' : 'btn--outline'}`}>
            View &amp; apply <ArrowRight size={16} />
          </Link>
        </article>
      ))}
    </>
  )
}

export default function JoinUs() {
  usePageTitle('Join us')

  return (
    <>
      <PageHero
        eyebrow="Join us"
        title="Join the AstraLoom team"
        lead="Work remotely on real client projects, learn from experienced engineers, and build a path from contractor to full engineer."
      >
        <div className="btn-row">
          <a href="#roles" className="btn btn--primary">
            See open roles <ArrowRight size={16} />
          </a>
        </div>
      </PageHero>

      <section className="section section--flush-top anchor-target" id="roles">
        <div className="container">
          <h2 className="h2 section-title">Open roles</h2>
          <div className="roles">
            <OpenRoles />
            <article className="card role role--muted">
              <div>
                <h3>Don't see your role?</h3>
                <p>
                  Send us an application and tell us what you are good at. We are always glad to meet talented
                  developers and designers.
                </p>
              </div>
              <a href="#apply" className="btn btn--outline">
                Apply now
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Why join" title="What working with us looks like" />
          <div className="grid grid--4">
            {perks.map((p) => (
              <article key={p.title} className="card card--compact">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we hire" title="From application to offer" />
          <ol className="hire-steps">
            {hiringSteps.map((s, i) => (
              <li key={s.title}>
                <span className="hire-steps__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--flush-top section--last anchor-target" id="apply">
        <div className="container">
          <div className="form-wrap">
            <SectionHead
              eyebrow="Open application"
              title="Don't see your role? Apply anyway"
              lead="Tell us about yourself and attach your resume. Fields marked * are required. You must send a confirmation email from your own account to complete your application."
            />
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  )
}
