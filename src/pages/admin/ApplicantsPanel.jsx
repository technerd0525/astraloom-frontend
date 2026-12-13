import { useEffect, useState } from 'react'
import { Download, Eye, FileText, Mail, MessageCircle, Phone, Send, Trash2 } from 'lucide-react'
import Drawer from '../../components/admin/Drawer'
import ResumePreview from '../../components/admin/ResumePreview'
import { Field } from '../../components/forms'
import {
  adminDeleteApplication,
  downloadResume,
  adminListApplications,
  adminListJobs,
  adminUpdateApplication,
} from '../../api/client'
import { useAsync } from '../../hooks/useAsync'

export const APPLICATION_STATUSES = ['new', 'reviewing', 'shortlisted', 'interview', 'rejected', 'hired']
const EMAIL_CONFIRMATION = [
  ['NOT_RECEIVED', 'Not received'],
  ['RECEIVED', 'Received'],
  ['MANUALLY_VERIFIED', 'Manually verified'],
]
const PAGE_SIZE = 20

const label = (s) => s[0].toUpperCase() + s.slice(1)
const digits = (s) => s.replace(/[^\d]/g, '')
const formatDate = (d) => new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
const formatApplied = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}/${month}/${day} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
}

function useDebounced(value, ms = 350) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return debounced
}

function StatusSelect({ value, onChange, id, label: ariaLabel }) {
  return (
    <select
      id={id}
      aria-label={ariaLabel}
      className={`input input--compact status-select status-select--${value}`}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {APPLICATION_STATUSES.map((s) => (
        <option key={s} value={s}>
          {label(s)}
        </option>
      ))}
    </select>
  )
}

function ApplicantDrawer({ application, onClose, onUpdated, onDeleted, onPreview }) {
  const a = application
  const savedEmail = a.emailConfirmationStatus || 'NOT_RECEIVED'
  const savedNotes = a.notes || ''

  const [status, setStatus] = useState(a.status)
  const [emailConfirmation, setEmailConfirmation] = useState(savedEmail)
  const [notes, setNotes] = useState(savedNotes)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState('')
  const [confirming, setConfirming] = useState(false)

  const dirty = status !== a.status || emailConfirmation !== savedEmail || notes !== savedNotes
  const saving = busy === 'save'

  const contacts = [
    { icon: Mail, label: 'Email', value: a.email, href: `mailto:${a.email}` },
    a.phone && { icon: Phone, label: 'Phone', value: a.phone, href: `tel:${a.phone.replace(/\s/g, '')}` },
    a.whatsapp && { icon: MessageCircle, label: 'WhatsApp', value: a.whatsapp, href: `https://wa.me/${digits(a.whatsapp)}` },
    a.telegram && { icon: Send, label: 'Telegram', value: a.telegram, href: `https://t.me/${a.telegram.replace(/^@/, '')}` },
  ].filter(Boolean)

  async function run(kind, fn) {
    setBusy(kind)
    setMessage('')
    try {
      await fn()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setBusy('')
    }
  }

  function discard() {
    onClose()
  }

  function requestClose() {
    if (saving) return
    if (dirty) {
      setConfirming(true)
      return
    }
    onClose()
  }

  async function save() {
    if (!dirty) {
      onClose()
      return
    }
    setBusy('save')
    setMessage('')
    try {
      const updated = await adminUpdateApplication(a._id, {
        status,
        emailConfirmationStatus: emailConfirmation,
        notes,
      })
      onUpdated(updated)
      onClose()
    } catch (err) {
      setConfirming(false)
      setMessage(err.message)
    } finally {
      setBusy('')
    }
  }

  return (
    <Drawer
      title={a.name}
      onClose={requestClose}
      footer={
        <>
          <button type="button" className="btn btn--outline" onClick={discard} disabled={saving}>
            Discard
          </button>
          <button type="button" className="btn btn--primary" onClick={save} disabled={saving || !dirty}>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </>
      }
    >
      <div className="applicant">
        <p className="admin-sub">
          Applied for <strong>{a.jobTitle}</strong> · {formatDate(a.createdAt)}
        </p>

        <Field label="Status" name="drawer-status" hint="Change status, then click Save.">
          <StatusSelect id="drawer-status" value={status} onChange={setStatus} />
        </Field>

        <dl className="applicant__facts">
          <div>
            <dt>Country</dt>
            <dd>{a.country}</dd>
          </div>
          <div>
            <dt>Work authorization</dt>
            <dd>{a.workAuthorization}</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>{a.languages?.join(', ') || '–'}</dd>
          </div>
          <div>
            <dt>Resume</dt>
            <dd>
              {a.resume?.originalName} ({Math.max(1, Math.round((a.resume?.size || 0) / 1024))} KB)
            </dd>
          </div>
          <div>
            <dt>ID</dt>
            <dd>{a.number ?? '–'}</dd>
          </div>
          <div>
            <dt>Reference</dt>
            <dd>{a.reference || '–'}</dd>
          </div>
          <div>
            <dt>Source</dt>
            <dd>{a.source || 'website'}</dd>
          </div>
        </dl>

        <div className="applicant__resume-actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => onPreview(a)} disabled={Boolean(busy)}>
            <FileText size={15} /> Preview resume
          </button>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            disabled={busy === 'resume'}
            onClick={() => run('resume', () => downloadResume(a._id, { applicantName: a.name }))}
          >
            <Download size={15} /> {busy === 'resume' ? 'Preparing…' : 'Download resume'}
          </button>
          <button
            type="button"
            className="btn btn--outline btn--danger btn--sm"
            disabled={busy === 'delete' || saving}
            onClick={() => {
              if (!window.confirm(`Delete ${a.name}'s application and resume? This cannot be undone.`)) return
              run('delete', async () => {
                await adminDeleteApplication(a._id)
                onDeleted()
              })
            }}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>

        <ul className="applicant__contacts">
          {contacts.map(({ icon: Icon, label: name, value, href }) => (
            <li key={name}>
              <Icon size={16} aria-hidden="true" />
              <span className="label">{name}</span>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {value}
              </a>
            </li>
          ))}
        </ul>

        {a.contactInfo && (
          <div>
            <h3 className="applicant__heading">Other contact info</h3>
            <p className="applicant__text">{a.contactInfo}</p>
          </div>
        )}

        <Field label="Email confirmation" name="drawer-email" hint="Mark this when the candidate's own email arrives. Opening a draft is not confirmation.">
          <select
            id="drawer-email"
            className="input"
            value={emailConfirmation}
            onChange={(e) => setEmailConfirmation(e.target.value)}
          >
            {EMAIL_CONFIRMATION.map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Internal notes" name="notes" hint="Only visible to admins.">
          <textarea id="notes" className="input" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </Field>

        {message && (
          <p className="form-status form-status--error" role="alert">
            {message}
          </p>
        )}
      </div>

      {confirming && (
        <div className="drawer-confirm" role="alertdialog" aria-modal="true" aria-labelledby="applicant-confirm-title">
          <div className="drawer-confirm__card">
            <h3 id="applicant-confirm-title" className="h3">
              Save changes?
            </h3>
            <p>You changed this applicant. Discard those edits, or save them.</p>
            <div className="drawer-confirm__actions">
              <button type="button" className="btn btn--outline" onClick={discard} disabled={saving}>
                Discard
              </button>
              <button type="button" className="btn btn--primary" onClick={save} disabled={saving}>
                {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Drawer>
  )
}

export default function ApplicantsPanel({ job = '', onJobChange, onChange }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [emailConfirmation, setEmailConfirmation] = useState('')
  const [page, setPage] = useState(1)
  const [pageInput, setPageInput] = useState('1')
  const [sort, setSort] = useState('asc')
  const [selected, setSelected] = useState(null)
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')
  const q = useDebounced(search)

  useEffect(() => setPage(1), [q, job, status, emailConfirmation])

  const jobs = useAsync(() => adminListJobs(), [])
  const list = useAsync(
    () => adminListApplications({ q, job, status, emailConfirmation, page, limit: PAGE_SIZE, sort }),
    [q, job, status, emailConfirmation, page, sort],
  )
  const items = [...(list.data?.data || [])].sort((a, b) => {
    const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    return sort === 'asc' ? diff : -diff
  })
  const pagination = list.data?.pagination

  useEffect(() => {
    setPageInput(String(pagination?.page ?? page))
  }, [pagination?.page, page])

  function goToPage(raw) {
    const max = pagination?.pages || 1
    const next = Math.min(max, Math.max(1, Number.parseInt(String(raw), 10) || 1))
    setPageInput(String(next))
    setPage(next)
  }

  function replaceItem(updated) {
    list.setData({ ...list.data, data: items.map((i) => (i._id === updated._id ? { ...i, ...updated } : i)) })
    if (selected?._id === updated._id) setSelected((s) => ({ ...s, ...updated }))
    onChange?.()
  }

  async function markViewed(application) {
    if (!application || application.viewed) return
    replaceItem({ ...application, viewed: true })
    try {
      replaceItem(await adminUpdateApplication(application._id, { viewed: true }))
    } catch (err) {
      replaceItem({ ...application, viewed: false })
      // Production may not have viewedAt yet; avoid a confusing "Nothing to update." toast.
      if (err?.message && err.message !== 'Nothing to update.') {
        setError(err.message || 'Could not mark applicant as viewed.')
      }
    }
  }

  function openDetail(application) {
    setSelected(application)
    markViewed(application)
  }

  function openPreview(application) {
    setPreview(application)
    markViewed(application)
  }

  async function quickStatus(application, next) {
    setError('')
    try {
      replaceItem(await adminUpdateApplication(application._id, { status: next }))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="admin-panel">
      <div className="admin-filters">
        <input
          type="search"
          className="input"
          placeholder="Search name, email, country, language…"
          aria-label="Search applicants"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="input"
          aria-label="Filter by job"
          value={job}
          onChange={(e) => onJobChange?.(e.target.value)}
        >
          <option value="">All jobs</option>
          <option value="open">Open applications</option>
          {(jobs.data || []).map((j) => (
            <option key={j._id} value={j._id}>
              {j.title}
              {j.status !== 'open' ? ` (${j.status})` : ''}
            </option>
          ))}
        </select>
        <select className="input" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {APPLICATION_STATUSES.map((s) => (
            <option key={s} value={s}>
              {label(s)}
            </option>
          ))}
        </select>
        <select className="input" aria-label="Filter by email confirmation" value={emailConfirmation} onChange={(e) => setEmailConfirmation(e.target.value)}>
          <option value="">All email confirmations</option>
          {EMAIL_CONFIRMATION.map(([value, name]) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="form-status form-status--error">{error}</p>}
      {list.error && <p className="form-status form-status--error">{list.error.message}</p>}
      {list.loading && !list.data && <p className="muted-note">Loading applicants…</p>}
      {list.data && items.length === 0 && <p className="muted-note">No applicants match these filters.</p>}

      {items.length > 0 && (
        <div className={`admin-table-wrap${list.loading ? ' is-loading' : ''}`}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Applicant</th>
                <th>Job</th>
                <th>Country</th>
                <th>Languages</th>
                <th>Status</th>
                <th>Email</th>
                <th aria-sort={sort === 'asc' ? 'ascending' : 'descending'}>
                  <button
                    type="button"
                    className="table-sort"
                    onClick={() => {
                      setSort((current) => (current === 'asc' ? 'desc' : 'asc'))
                      setPage(1)
                    }}
                  >
                    Applied {sort === 'asc' ? '↑' : '↓'}
                  </button>
                </th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {items.map((a) => (
                <tr key={a._id} className={a.viewed ? 'is-viewed' : undefined}>
                  <td>{a.number ?? '–'}</td>
                  <td>
                    <button type="button" className="link-button" onClick={() => openDetail(a)}>
                      {a.name}
                    </button>
                    <div className="admin-sub">{a.email}</div>
                    {a.reference && <div className="admin-sub">{a.reference}</div>}
                  </td>
                  <td>{a.jobTitle}</td>
                  <td>{a.country}</td>
                  <td>{a.languages?.join(', ')}</td>
                  <td>
                    <StatusSelect value={a.status} label={`Status for ${a.name}`} onChange={(next) => quickStatus(a, next)} />
                  </td>
                  <td>
                    <span
                      className={`badge badge--email-${(a.emailConfirmationStatus || 'NOT_RECEIVED').toLowerCase().replace(/_/g, '-')}`}
                    >
                      {EMAIL_CONFIRMATION.find(([value]) => value === (a.emailConfirmationStatus || 'NOT_RECEIVED'))?.[1] ||
                        'Not received'}
                    </span>
                  </td>
                  <td>{formatApplied(a.createdAt)}</td>
                  <td>
                    <div className="admin-actions">
                      <button type="button" className="icon-btn" onClick={() => openDetail(a)} aria-label={`View ${a.name}`}>
                        <Eye size={15} />
                      </button>
                      <button type="button" className="icon-btn" onClick={() => openPreview(a)} aria-label={`Preview ${a.name}'s resume`}>
                        <FileText size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => downloadResume(a._id, { applicantName: a.name }).catch((err) => setError(err.message))}
                        aria-label={`Download ${a.name}'s resume`}
                      >
                        <Download size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pagination && pagination.pages > 1 && (
        <div className="admin-pager">
          <button type="button" className="btn btn--outline btn--sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </button>
          <label className="admin-pager__goto">
            <span className="muted-note">Page</span>
            <input
              type="number"
              className="input input--compact admin-pager__input"
              min={1}
              max={pagination.pages}
              value={pageInput}
              aria-label="Go to page"
              onChange={(e) => setPageInput(e.target.value)}
              onBlur={() => goToPage(pageInput)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  goToPage(pageInput)
                }
              }}
            />
            <span className="muted-note">
              of {pagination.pages} · {pagination.total} applicants
            </span>
          </label>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            disabled={page >= pagination.pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {selected && (
        <ApplicantDrawer
          key={selected._id}
          application={selected}
          onClose={() => setSelected(null)}
          onUpdated={replaceItem}
          onPreview={openPreview}
          onDeleted={() => {
            setSelected(null)
            list.reload()
            onChange?.()
          }}
        />
      )}

      {preview && <ResumePreview application={preview} onClose={() => setPreview(null)} />}
    </section>
  )
}
