import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Wallet } from 'lucide-react'
import { Checklist, SectionHead, usePageTitle } from '../components/ui'
import ApplicationForm from '../components/ApplicationForm'
import { getJob } from '../api/client'
import { useAsync } from '../hooks/useAsync'
import { jobTags, postedLabel } from '../data/careers'
import { site } from '../site'
import NotFound from './NotFound'

const SCHEMA_EMPLOYMENT = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  contract: 'CONTRACTOR',
  freelance: 'CONTRACTOR',
  internship: 'INTERN',
}

function useJobMetadata(job) {
  useEffect(() => {
    if (!job) return undefined
    const url = `${window.location.origin}/join/${job.slug}`
    const previousCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
    const previousDescription = document.querySelector('meta[name="description"]')?.getAttribute('content')
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', url)
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', (job.summary || job.description || job.title).slice(0, 160))

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'jobposting-jsonld'
    const posting = {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: job.title,
      description: [job.summary, job.description].filter(Boolean).join('\n\n') || job.title,
      datePosted: job.publishedAt || job.createdAt,
      employmentType: SCHEMA_EMPLOYMENT[job.employmentType] || 'OTHER',
      directApply: true,
      identifier: { '@type': 'PropertyValue', name: site.name, value: job.id },
      hiringOrganization: {
        '@type': 'Organization',
        name: site.legalName,
        sameAs: window.location.origin,
        email: site.email,
      },
      url,
    }
    if (job.applicationDeadline) posting.validThrough = job.applicationDeadline
    if (job.remote) {
      posting.jobLocationType = 'TELECOMMUTE'
      posting.applicantLocationRequirements = { '@type': 'Country', name: 'United States' }
    } else {
      posting.jobLocation = {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressLocality: job.location || 'United States' },
      }
    }
    script.textContent = JSON.stringify(posting)
    document.head.appendChild(script)
    return () => {
      script.remove()
      if (previousCanonical) canonical.setAttribute('href', previousCanonical)
      else canonical.remove()
      if (previousDescription) meta.setAttribute('content', previousDescription)
      else meta.remove()
    }
  }, [job])
}

export default function JobDetail() {
  const { slug } = useParams()
  const { data: job, error, loading, reload } = useAsync(() => getJob(slug), [slug])
  usePageTitle(job ? job.title : 'Join us')
  useJobMetadata(job)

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
    job.preferredQualifications?.length > 0 ||
    Boolean(job.salaryRange) ||
    Boolean(job.applicationDeadline)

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
            {job.preferredQualifications?.length > 0 && (
              <div>
                <h2 className="h3">Nice to have</h2>
                <Checklist items={job.preferredQualifications} />
              </div>
            )}
            {job.salaryRange && (
              <p className="job-salary">
                <Wallet size={16} aria-hidden="true" /> {job.salaryRange}
              </p>
            )}
            {job.applicationDeadline && (
              <p className="job-posted">
                Apply by <time dateTime={job.applicationDeadline}>{new Date(job.applicationDeadline).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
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
              lead="Fields marked * are required. You must send a confirmation email from your own account to complete your application. We reply to every confirmed application by email."
            />
            <ApplicationForm job={job} />
          </div>
        </div>
      </section>
    </>
  )
}
