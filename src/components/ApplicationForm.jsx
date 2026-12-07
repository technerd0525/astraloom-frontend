import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileText, MessageCircle, Upload, User, X } from 'lucide-react'
import CountryInput from './CountryInput'
import { ConsentCheckbox, Field, SubmitError, isEmail, phoneError, useForm } from './forms'
import { applyOpen, applyToJob } from '../api/client'
import { RESUME_ACCEPT, RESUME_MAX_MB, workAuthorizationOptions } from '../data/careers'
import { countrySet } from '../data/countries'
import { site } from '../site'

const initialValues = {
  name: '',
  country: 'United States',
  workAuthorization: '',
  email: '',
  phone: '',
  whatsapp: '',
  telegram: '',
  contactInfo: '',
  languages: '',
  resume: null,
  website: '',
  consent: false,
}

const RESUME_EXT = /\.(pdf|docx?)$/i

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!countrySet.has(v.country.trim().toLowerCase())) e.country = 'Please choose your country from the list.'
  if (!v.workAuthorization) e.workAuthorization = 'Please choose your work authorization.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
  const phone = phoneError(v.phone, true)
  if (phone) e.phone = phone
  const whatsapp = phoneError(v.whatsapp, false)
  if (whatsapp) e.whatsapp = whatsapp
  if (!v.languages.trim()) e.languages = 'Please list at least one language you speak.'
  if (!v.resume) e.resume = 'Please upload your resume.'
  else if (!RESUME_EXT.test(v.resume.name)) e.resume = 'Resume must be a PDF, DOC, or DOCX file.'
  else if (v.resume.size > RESUME_MAX_MB * 1024 * 1024) e.resume = `Resume must be ${RESUME_MAX_MB} MB or smaller.`
  if (!v.consent) e.consent = 'Please agree so we can process your application.'
  return e
}

function toFormData(values, source) {
  const fd = new FormData()
  for (const key of ['name', 'country', 'workAuthorization', 'email', 'phone', 'whatsapp', 'telegram', 'contactInfo', 'languages', 'website']) {
    fd.append(key, values[key].trim())
  }
  fd.append('consent', values.consent ? 'true' : 'false')
  fd.append('source', source)
  fd.append('idempotencyKey', crypto.randomUUID())
  fd.append('resume', values.resume)
  return fd
}

const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)
const SOURCES = new Set(['website', 'linkedin', 'referral', 'other'])

function formatSubmitted(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
}

function ConfirmationEmail({ receipt }) {
  const [copied, setCopied] = useState('')
  const mail = receipt?.emailConfirmation
  if (!mail) return null

  async function copy(kind, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
    } catch {
      setCopied('error')
    }
  }

  return (
    <div className="confirm-email">
      <h3>Help us reach you</h3>
      <p>
        Thank you for applying to {site.name}. To help ensure you receive interview invitations and recruitment updates,
        please send us a quick confirmation email from your own account.
      </p>
      <dl className="confirm-email__facts">
        <div>
          <dt>Name</dt>
          <dd>{receipt.candidateName}</dd>
        </div>
        <div>
          <dt>Position</dt>
          <dd>{receipt.jobTitle}</dd>
        </div>
        <div>
          <dt>Reference</dt>
          <dd>{receipt.reference}</dd>
        </div>
        <div>
          <dt>Submitted</dt>
          <dd>{formatSubmitted(receipt.submittedAt)}</dd>
        </div>
        <div>
          <dt>Recruitment email</dt>
          <dd>{mail.recruitmentEmail}</dd>
        </div>
      </dl>
      <div className="btn-row">
        <a className="btn btn--primary btn--sm" href={mail.gmail} target="_blank" rel="noreferrer">
          Send with Gmail
        </a>
        <a className="btn btn--outline btn--sm" href={mail.outlook} target="_blank" rel="noreferrer">
          Send with Outlook
        </a>
        <a className="btn btn--outline btn--sm" href={mail.mailto}>
          Open email app
        </a>
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn--outline btn--sm" onClick={() => copy('message', `Subject: ${mail.subject}\n\n${mail.body}`)}>
          Copy email message
        </button>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => copy('address', mail.recruitmentEmail)}>
          Copy recruitment email
        </button>
      </div>
      {copied === 'message' && <p className="field__hint">Email message copied.</p>}
      {copied === 'address' && <p className="field__hint">Recruitment email copied.</p>}
      {copied === 'error' && <p className="field__hint">Copy did not work in this browser. You can still use the email buttons.</p>}
      <p className="field__hint">
        Opening a draft does not confirm the email. Send it yourself. Your application is already submitted either way.
      </p>
    </div>
  )
}

// `job` is the job post being applied for; leave it out for an open application.
export default function ApplicationForm({ job }) {
  const form = useForm(initialValues, validate, job ? `astraloom-apply:${job.id}` : 'astraloom-apply:open')
  const { bind, errors, status, values, setField } = form
  const fileRef = useRef(null)
  const [receipt, setReceipt] = useState(null)
  const [params] = useSearchParams()
  const source = SOURCES.has(params.get('source')) ? params.get('source') : 'website'

  function send(v) {
    const fd = toFormData(v, source)
    const request = job ? applyToJob(job.id, fd) : applyOpen(fd)
    return request.then((data) => {
      setReceipt(data)
      return data
    })
  }

  function clearResume() {
    setField('resume', null)
    if (fileRef.current) fileRef.current.value = ''
  }

  if (status === 'success') {
    return (
      <div className="card form-card success-panel" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>Application sent</h3>
        <p>
          Thanks for applying{job ? ` for ${job.title}` : ''}. We read every application and will reply by email.
        </p>
        <ConfirmationEmail receipt={receipt} />
        <button type="button" className="btn btn--outline" onClick={() => { setReceipt(null); form.reset() }}>
          Send another application
        </button>
      </div>
    )
  }

  return (
    <form className="card form-card form" noValidate onSubmit={(e) => form.handleSubmit(e, send)}>
      <fieldset className="form-section">
        <legend>
          <User size={18} aria-hidden="true" /> About you
        </legend>
        <Field label="Full name" name="name" required error={errors.name}>
          <input className="input" autoComplete="name" placeholder="Enter your full name" {...bind('name')} />
        </Field>
        <div className="form-row">
          <Field label="Country" name="country" required error={errors.country}>
            <CountryInput
              id="country"
              value={values.country}
              invalid={Boolean(errors.country)}
              describedBy={errors.country ? 'country-error' : undefined}
              onChange={(name) => setField('country', name)}
            />
          </Field>
          <Field label="Work authorization" name="workAuthorization" required error={errors.workAuthorization}>
            <select className="input" {...bind('workAuthorization')}>
              <option value="">Select one</option>
              {workAuthorizationOptions.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field
          label="Languages"
          name="languages"
          required
          hint="Separate languages with commas, e.g. English, Spanish"
          error={errors.languages}
        >
          <input className="input" placeholder="English, Spanish" {...bind('languages')} />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <MessageCircle size={18} aria-hidden="true" /> Contact information
        </legend>
        <div className="form-row">
          <Field label="Email address" name="email" required error={errors.email}>
            <input className="input" type="email" autoComplete="email" placeholder="your.email@example.com" {...bind('email')} />
          </Field>
          <Field label="Phone number" name="phone" required error={errors.phone}>
            <input className="input" type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 (555) 555-0100" {...bind('phone')} />
          </Field>
        </div>
        <div className="form-row">
          <Field label="WhatsApp" name="whatsapp" error={errors.whatsapp}>
            <input className="input" type="tel" placeholder="+1 (555) 555-0100" {...bind('whatsapp')} />
          </Field>
          <Field label="Telegram" name="telegram" error={errors.telegram}>
            <input className="input" placeholder="@username" {...bind('telegram')} />
          </Field>
        </div>
        <Field
          label="Other contact info"
          name="contactInfo"
          hint="Anything else we should know, e.g. best time to reach you, Skype, or LinkedIn."
          error={errors.contactInfo}
        >
          <textarea className="input input--short" rows={3} {...bind('contactInfo')} />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <FileText size={18} aria-hidden="true" /> Resume
        </legend>
        <Field
          label="Upload your resume"
          name="resume"
          required
          hint={`PDF, DOC, or DOCX, up to ${RESUME_MAX_MB} MB`}
          error={errors.resume}
        >
          <input
            ref={fileRef}
            id="resume"
            name="resume"
            type="file"
            accept={RESUME_ACCEPT}
            className="visually-hidden"
            aria-invalid={errors.resume ? true : undefined}
            aria-describedby={errors.resume ? 'resume-error' : undefined}
            onChange={(e) => setField('resume', e.target.files?.[0] || null)}
          />
          {values.resume ? (
            <div className="file-chip">
              <FileText size={18} aria-hidden="true" />
              <span className="file-chip__name">{values.resume.name}</span>
              <span className="file-chip__size">{formatSize(values.resume.size)}</span>
              <button type="button" className="icon-btn" onClick={clearResume} aria-label="Remove resume">
                <X size={16} />
              </button>
            </div>
          ) : (
            <label htmlFor="resume" className={`file-drop${errors.resume ? ' file-drop--invalid' : ''}`}>
              <Upload size={20} aria-hidden="true" />
              <span>Choose a file</span>
            </label>
          )}
        </Field>
        <ConsentCheckbox form={form} />
      </fieldset>

      {/* Honeypot: hidden from people, often filled in by spam bots. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" {...bind('website')} />
      </div>

      {status === 'error' && <SubmitError message={form.submitError} />}

      <button type="submit" className="btn btn--primary btn--block" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Submit application'} <ArrowRight size={16} />
      </button>
    </form>
  )
}
