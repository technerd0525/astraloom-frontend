import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react'
import Drawer from '../../components/admin/Drawer'
import { Field } from '../../components/forms'
import { adminCreateJob, adminDeleteJob, adminListJobs, adminUpdateJob } from '../../api/client'
import { useAsync } from '../../hooks/useAsync'
import { employmentTypeLabels } from '../../data/careers'

const STATUS_FILTERS = ['', 'open', 'draft', 'closed']

const emptyJob = {
  title: '',
  slug: '',
  department: '',
  location: 'Remote',
  employmentType: 'full-time',
  remote: true,
  status: 'open',
  salaryRange: '',
  tags: '',
  summary: '',
  description: '',
  responsibilities: '',
  requirements: '',
}

const lines = (text) => text.split('\n').map((s) => s.trim()).filter(Boolean)

function validateJob(f) {
  const errors = {}
  const length = (name, label, max, min = 0) => {
    const count = f[name].trim().length
    if (count < min) errors[name] = `Please enter a ${label.toLowerCase()}.`
    else if (count > max) errors[name] = `${label} must be ${max} characters or fewer. It is ${count}.`
  }
  length('title', 'Job title', 120, 2)
  length('department', 'Department', 80)
  length('location', 'Location', 120)
  length('salaryRange', 'Salary range', 80)
  length('summary', 'Summary', 400)
  length('description', 'Description', 10000)
  if (f.slug.trim() && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(f.slug.trim().toLowerCase())) {
    errors.slug = 'Slug may only contain lowercase letters, numbers, and dashes.'
  }
  const tags = f.tags.split(',').map((s) => s.trim()).filter(Boolean)
  const longTag = tags.find((tag) => tag.length > 80)
  if (tags.length > 10) errors.tags = 'A job can have at most 10 tags.'
  else if (longTag) errors.tags = `Each tag must be 80 characters or fewer. "${longTag.slice(0, 48)}" is ${longTag.length}.`
  for (const [name, label] of [
    ['responsibilities', 'Responsibilities'],
    ['requirements', 'Requirements'],
  ]) {
    const items = lines(f[name])
    const longLine = items.find((line) => line.length > 500)
    if (items.length > 50) errors[name] = `${label} can include at most 50 lines.`
    else if (longLine) errors[name] = `Each ${label.toLowerCase()} line must be 500 characters or fewer. One line is ${longLine.length}.`
  }
  return errors
}

function toForm(job) {
  if (!job) return emptyJob
  return {
    ...emptyJob,
    ...job,
    tags: (job.tags || []).join(', '),
    responsibilities: (job.responsibilities || []).join('\n'),
    requirements: (job.requirements || []).join('\n'),
  }
}

function toPayload(f) {
  return {
    title: f.title.trim(),
    ...(f.slug.trim() ? { slug: f.slug.trim() } : {}),
    department: f.department.trim(),
    location: f.location.trim(),
    employmentType: f.employmentType,
    remote: f.remote,
    status: f.status,
    salaryRange: f.salaryRange.trim(),
    tags: f.tags.split(',').map((s) => s.trim()).filter(Boolean),
    summary: f.summary.trim(),
    description: f.description.trim(),
    responsibilities: lines(f.responsibilities),
    requirements: lines(f.requirements),
  }
}

function JobEditor({ job, onClose, onSaved }) {
  const [form, setForm] = useState(() => toForm(job))
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const set = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [name]: value }))
    setFieldErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
  }

  async function save(e) {
    e.preventDefault()
    const problems = validateJob(form)
    if (Object.keys(problems).length) {
      setFieldErrors(problems)
      setError(Object.values(problems)[0])
      return
    }
    setSaving(true)
    setError('')
    setFieldErrors({})
    try {
      const payload = toPayload(form)
      if (job) await adminUpdateJob(job._id, payload)
      else await adminCreateJob(payload)
      onSaved()
    } catch (err) {
      const next = {}
      for (const detail of err.details || []) {
        const name = String(detail.field || '').split('.')[0]
        if (name && !next[name]) next[name] = detail.message
      }
      setFieldErrors(next)
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <Drawer
      title={job ? 'Edit job post' : 'New job post'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn--outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="job-editor" className="btn btn--primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save job'}
          </button>
        </>
      }
    >
      <form id="job-editor" className="form" onSubmit={save}>
        <Field label="Job title" name="title" required error={fieldErrors.title}>
          <input id="title" className="input" value={form.title} onChange={set('title')} />
        </Field>
        <div className="form-row">
          <Field label="Status" name="status" error={fieldErrors.status} hint="Open jobs show on the careers page. Choose Draft to keep a post hidden.">
            <select id="status" className="input" value={form.status} onChange={set('status')}>
              <option value="draft">Draft</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </Field>
          <Field label="Employment type" name="employmentType" error={fieldErrors.employmentType}>
            <select id="employmentType" className="input" value={form.employmentType} onChange={set('employmentType')}>
              {Object.entries(employmentTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <div className="form-row">
          <Field label="Department" name="department" error={fieldErrors.department}>
            <input id="department" className="input" placeholder="Engineering" value={form.department} onChange={set('department')} />
          </Field>
          <Field label="Location" name="location" error={fieldErrors.location}>
            <input id="location" className="input" value={form.location} onChange={set('location')} />
          </Field>
        </div>
        <label className="checkbox">
          <input type="checkbox" checked={form.remote} onChange={set('remote')} />
          <span>Remote role</span>
        </label>
        <div className="form-row">
          <Field label="Salary range" name="salaryRange" error={fieldErrors.salaryRange} hint="Optional, shown on the job page. Up to 80 characters.">
            <input id="salaryRange" className="input" placeholder="$800 – $1,200 / month" value={form.salaryRange} onChange={set('salaryRange')} />
          </Field>
          <Field label="Tags" name="tags" error={fieldErrors.tags} hint="Separate with commas, e.g. React, Node.js. Each tag can be 80 characters.">
            <input id="tags" className="input" value={form.tags} onChange={set('tags')} />
          </Field>
        </div>
        <Field label="URL slug" name="slug" error={fieldErrors.slug} hint="Leave empty to generate from the title.">
          <input id="slug" className="input" placeholder="tech-contractor" value={form.slug} onChange={set('slug')} />
        </Field>
        <Field label="Summary" name="summary" error={fieldErrors.summary} hint="One or two sentences shown in the job list. Up to 400 characters.">
          <textarea id="summary" className="input input--short" rows={2} value={form.summary} onChange={set('summary')} />
        </Field>
        <Field label="Description" name="description" error={fieldErrors.description} hint="Leave a blank line between paragraphs.">
          <textarea id="description" className="input" rows={6} value={form.description} onChange={set('description')} />
        </Field>
        <Field label="Responsibilities" name="responsibilities" error={fieldErrors.responsibilities} hint="One per line. Each line can be 500 characters.">
          <textarea id="responsibilities" className="input" rows={5} value={form.responsibilities} onChange={set('responsibilities')} />
        </Field>
        <Field label="Requirements" name="requirements" error={fieldErrors.requirements} hint="One per line. Each line can be 500 characters.">
          <textarea id="requirements" className="input" rows={5} value={form.requirements} onChange={set('requirements')} />
        </Field>
        {error && (
          <p className="form-status form-status--error" role="alert">
            {error}
          </p>
        )}
      </form>
    </Drawer>
  )
}

export default function JobsPanel({ onChange }) {
  const [status, setStatus] = useState('')
  const [editing, setEditing] = useState(null) // null | 'new' | job
  const [notice, setNotice] = useState('')
  const { data: jobs, error, loading, reload } = useAsync(() => adminListJobs({ status }), [status])

  function afterChange(message) {
    setNotice(message)
    reload()
    onChange?.()
  }

  async function remove(job) {
    const warning = job.applicationCount
      ? `"${job.title}" has ${job.applicationCount} applicant(s), so it will be closed instead of deleted. Continue?`
      : `Delete "${job.title}"? This cannot be undone.`
    if (!window.confirm(warning)) return
    try {
      const res = await adminDeleteJob(job._id)
      afterChange(res.closedInstead ? `"${job.title}" was closed.` : `"${job.title}" was deleted.`)
    } catch (err) {
      setNotice(err.message)
    }
  }

  return (
    <section className="admin-panel">
      <div className="admin-toolbar">
        <div className="chips" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((s) => (
            <button key={s || 'all'} type="button" className="chip chip--button" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s ? s[0].toUpperCase() + s.slice(1) : 'All'}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => setEditing('new')}>
          <Plus size={16} /> New job
        </button>
      </div>

      {notice && (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      )}

      {loading && <p className="muted-note">Loading jobs…</p>}
      {error && <p className="form-status form-status--error">{error.message}</p>}
      {jobs && jobs.length === 0 && <p className="muted-note">No job posts yet. Create your first one.</p>}

      {jobs && jobs.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Type</th>
                <th>Location</th>
                <th>Applicants</th>
                <th>Updated</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>
                    <strong>{job.title}</strong>
                    {job.department && <div className="admin-sub">{job.department}</div>}
                  </td>
                  <td>
                    <span className={`badge badge--${job.status}`}>{job.status}</span>
                  </td>
                  <td>{employmentTypeLabels[job.employmentType]}</td>
                  <td>{job.remote ? `Remote${job.location && job.location !== 'Remote' ? ` · ${job.location}` : ''}` : job.location}</td>
                  <td>{job.applicationCount}</td>
                  <td>{new Date(job.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="admin-actions">
                      {job.status === 'open' && (
                        <Link to={`/join/${job.slug}`} target="_blank" rel="noreferrer" className="icon-btn" aria-label={`View ${job.title} on site`}>
                          <ExternalLink size={15} />
                        </Link>
                      )}
                      <button type="button" className="icon-btn" onClick={() => setEditing(job)} aria-label={`Edit ${job.title}`}>
                        <Pencil size={15} />
                      </button>
                      <button type="button" className="icon-btn icon-btn--danger" onClick={() => remove(job)} aria-label={`Delete ${job.title}`}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <JobEditor
          job={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            const wasNew = editing === 'new'
            setEditing(null)
            afterChange(wasNew ? 'Job post created.' : 'Job post saved.')
          }}
        />
      )}
    </section>
  )
}
