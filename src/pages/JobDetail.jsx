import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Wallet } from 'lucide-react'
import { Checklist, SectionHead, usePageTitle } from '../components/ui'
import ApplicationForm from '../components/ApplicationForm'
import { getJob } from '../api/client'
import { useAsync } from '../hooks/useAsync'
import { jobTags, postedLabel } from '../data/careers'
import NotFound from './NotFound'

export default function JobDetail() {
  const { slug } = useParams()
  const { data: job, error, loading, reload } = useAsync(() => getJob(slug), [slug])
  usePageTitle(job ? job.title : 'Join us')

  if (loading) {
    return (
      <section className="page-hero">
        <div className="container">
          <p className="muted-note" role="status">
            Loading role…
          </p>
        </div>
      </section>
    )
  }

  if (error?.status === 404) return <NotFound />

  if (error) {
    return (
      <section className="page-hero">
        <div className="container">
          <Link to="/join" className="link-arrow back-link">
            <ArrowLeft size={14} /> All open roles
          </Link>
          <h1 className="h2">We couldn't load this role</h1>
          <p className="lead">{error.message}</p>
          <div className="btn-row">
            <button type="button" className="btn btn--primary" onClick={reload}>
              Try again
            </button>
          </div>
        </div>
      </section>
    )
  }

  const hasPost =
    Boolean(job.description?.trim()) ||
    job.responsibilities?.length > 0 ||
    job.requirements?.length > 0 ||
    Boolean(job.salaryRange)

  return (
    <>
      <section className="page-hero job-page">
        <div className="container">
          <Link to="/join" className="link-arrow back-link">
            <ArrowLeft size={14} /> All open roles
          </Link>
          {job.department && <p className="eyebrow">{job.department}</p>}
          <h1 className="h1">{job.title}</h1>
          {postedLabel(job) && (
            <p className="job-posted">
              Posted <time dateTime={job.publishedAt}>{postedLabel(job)}</time>
            </p>
          )}
          {job.summary && <p className="lead">{job.summary}</p>}
          <ul className="tags job-tags">
            {jobTags(job).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <a href="#apply" className="btn btn--primary">
              Apply for this role <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section--flush-top job-page">
        <div className="container">
          <div className="job-body">
            {job.description?.trim() && <div className="job-description">{job.description}</div>}
            {job.responsibilities?.length > 0 && (
              <div>
                <h2 className="h3">What you'll do</h2>
                <Checklist items={job.responsibilities} />
              </div>
            )}
            {job.requirements?.length > 0 && (
              <div>
                <h2 className="h3">What we're looking for</h2>
                <Checklist items={job.requirements} />
              </div>
            )}
            {job.salaryRange && (
              <p className="job-salary">
                <Wallet size={16} aria-hidden="true" /> {job.salaryRange}
              </p>
            )}
            {!hasPost && <p className="muted-note">This role has no extra description yet.</p>}
          </div>
        </div>
      </section>

      <section className="section section--flush-top section--last anchor-target job-page" id="apply">
        <div className="container">
          <div className="form-wrap">
            <SectionHead
              eyebrow="Apply"
              title={`Apply for ${job.title}`}
              lead="Fields marked * are required. We reply to every application by email."
            />
            <ApplicationForm job={job} />
          </div>
        </div>
      </section>
    </>
  )
}
