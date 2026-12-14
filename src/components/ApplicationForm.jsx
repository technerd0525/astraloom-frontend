import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, MessageCircle, Upload, User, X } from 'lucide-react'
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
const RECRUITMENT_EMAIL = site.email

const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)
const SOURCES = new Set(['website', 'linkedin', 'referral', 'other'])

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

function buildConfirmationMail({ candidateName, jobTitle, reference }) {
  const subject = `Application Confirmation - ${reference}`
  const body = [
    'Hi AstraLoom Recruitment Team,',
    '',
    `I am confirming my application for the ${jobTitle} position.`,
    '',
    `Application UID: ${reference}`,
    '',
    'I look forward to hearing from you regarding the next steps.',
    '',
    'Thank you,',
    candidateName,
  ].join('\n')
  const subjectQuery = encodeURIComponent(subject)
  const bodyQuery = encodeURIComponent(body)
  const to = RECRUITMENT_EMAIL
  return {
    recruitmentEmail: to,
    subject,
    body,
    mailto: `mailto:${to}?subject=${subjectQuery}&body=${bodyQuery}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${subjectQuery}&body=${bodyQuery}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${subjectQuery}&body=${bodyQuery}`,
  }
}

function formatSubmitted(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
}

function ConfirmationStep({
  job,
  values,
  receipt,
  sentChecked,
  onSentChange,
  mailOpened,
  onMailOpen,
  onBack,
  onFinish,
  copied,
  onCopy,
}) {
  const jobTitle = job?.title || receipt?.jobTitle || 'Open application'
  const [gateMessage, setGateMessage] = useState('')
  const mail = useMemo(
    () =>
      buildConfirmationMail({
        candidateName: values.name.trim() || receipt?.candidateName || 'Applicant',
        jobTitle,
        reference: receipt?.reference || 'Pending',
      }),
    [values.name, jobTitle, receipt?.reference, receipt?.candidateName],
  )

  const canFinish = mailOpened && sentChecked

  function explainGate() {
    if (!mailOpened) {
      setGateMessage('You have not sent the confirmation email yet. Click “Send with Gmail” or “Send with Outlook”, send the message, then check the box.')
      return
    }
    if (!sentChecked) {
      setGateMessage('You have not confirmed sending yet. Check the box after you send the confirmation email.')
    }
  }

  function tryFinish() {
    if (!canFinish) {
      explainGate()
      return
    }
    setGateMessage('')
    onFinish()
  }

  return (
    <div className="card form-card form">
      <div className="confirm-email">
        <h3>Confirm your email to finish</h3>
        <p>
          Your application is saved. Click <strong>Send with Gmail</strong> or <strong>Send with Outlook</strong>, send the
          email from your account ({values.email || 'the address you entered'}), then check the box below and finish.
        </p>
        <dl className="confirm-email__facts">
          <div>
            <dt>Application UID</dt>
            <dd>{receipt?.reference || '–'}</dd>
          </div>
          <div>
            <dt>Name</dt>
            <dd>{values.name}</dd>
          </div>
          <div>
            <dt>Position</dt>
            <dd>{jobTitle}</dd>
          </div>
          <div>
            <dt>Your email</dt>
            <dd>{values.email}</dd>
          </div>
          <div>
            <dt>Recruitment email</dt>
            <dd>{mail.recruitmentEmail}</dd>
          </div>
        </dl>
        <div className="btn-row">
          <a
            className="btn btn--primary btn--sm"
            href={mail.gmail}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              setGateMessage('')
              onMailOpen('gmail')
            }}
          >
            Send with Gmail
          </a>
          <a
            className="btn btn--outline btn--sm"
            href={mail.outlook}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              setGateMessage('')
              onMailOpen('outlook')
            }}
          >
            Send with Outlook
          </a>
          <a className="btn btn--outline btn--sm" href={mail.mailto}>
            Open email app
          </a>
        </div>
        <div className="btn-row">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => onCopy('message', `Subject: ${mail.subject}\n\n${mail.body}`)}>
            Copy email message
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => onCopy('address', mail.recruitmentEmail)}>
            Copy recruitment email
          </button>
        </div>
        {copied === 'message' && <p className="field__hint">Email message copied.</p>}
        {copied === 'address' && <p className="field__hint">Recruitment email copied.</p>}
        {copied === 'error' && <p className="field__hint">Copy did not work in this browser. You can still use the email buttons.</p>}
        <p className="field__hint">
          {mailOpened
            ? 'You opened Gmail or Outlook. Send the message (it includes your application UID), then confirm below.'
            : 'You must click Send with Gmail or Send with Outlook before you can finish. The draft includes your application UID.'}
        </p>
      </div>

      <div className="field">
        <label className="checkbox">
          <input
            type="checkbox"
            checked={sentChecked}
            disabled={!mailOpened}
            onChange={(e) => {
              setGateMessage('')
              onSentChange(e.target.checked)
            }}
          />
          <span>I have sent the confirmation email from my email account.</span>
        </label>
      </div>

      {gateMessage && (
        <p className="form-status form-status--error" role="alert">
          {gateMessage}
        </p>
      )}

      <div className="btn-row">
        <button type="button" className="btn btn--outline" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
        <span
          className="submit-gate"
          onClick={!canFinish ? explainGate : undefined}
          onKeyDown={
            !canFinish
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    explainGate()
                  }
                }
              : undefined
          }
          role={!canFinish ? 'button' : undefined}
          tabIndex={!canFinish ? 0 : undefined}
          aria-disabled={!canFinish}
        >
          <button type="button" className="btn btn--primary" disabled={!canFinish} onClick={tryFinish}>
            Finish application <ArrowRight size={16} />
          </button>
        </span>
      </div>
    </div>
  )
}

// `job` is the job post being applied for; leave it out for an open application.
export default function ApplicationForm({ job }) {
  const storageKey = job ? `astraloom-apply:${job.id}` : 'astraloom-apply:open'
  const form = useForm(initialValues, validate, storageKey)
  const { bind, errors, values, setField, setErrors, reset } = form
  const fileRef = useRef(null)
  const createLock = useRef(false)
  const [receipt, setReceipt] = useState(null)
  const [step, setStep] = useState('form')
  const [finished, setFinished] = useState(false)
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState('')
  const [sentChecked, setSentChecked] = useState(false)
  const [mailOpened, setMailOpened] = useState(false)
  const [copied, setCopied] = useState('')
  const [params] = useSearchParams()
  const source = SOURCES.has(params.get('source')) ? params.get('source') : 'website'

  async function createApplication(v) {
    const fd = toFormData(v, source)
    const request = job ? applyToJob(job.id, fd) : applyOpen(fd)
    return request
  }

  function clearResume() {
    setField('resume', null)
    if (fileRef.current) fileRef.current.value = ''
  }

  async function copy(kind, text) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(kind)
    } catch {
      setCopied('error')
    }
  }

  async function onContinue(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setSentChecked(false)
    setMailOpened(false)
    setCopied('')
    setCreateError('')

    if (receipt) {
      setStep('confirm')
      return
    }

    if (createLock.current) return
    createLock.current = true
    setCreating(true)
    try {
      const data = await createApplication(values)
      setReceipt(data)
      setStep('confirm')
    } catch (err) {
      console.error(err)
      setCreateError(err?.status ? err.message : '')
    } finally {
      createLock.current = false
      setCreating(false)
    }
  }

  function onBackToForm() {
    setStep('form')
    setSentChecked(false)
    setMailOpened(false)
  }

  function onFinish() {
    if (!mailOpened || !sentChecked || !receipt) return
    try {
      sessionStorage.removeItem(storageKey)
    } catch {
      /* ignore */
    }
    setFinished(true)
  }

  function onResetAnother() {
    setReceipt(null)
    setFinished(false)
    setStep('form')
    setSentChecked(false)
    setMailOpened(false)
    setCreateError('')
    createLock.current = false
    reset()
  }

  if (finished && receipt) {
    return (
      <div className="card form-card success-panel" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>Application sent</h3>
        <p>
          Thanks for applying{job ? ` for ${job.title}` : ''}. Because you sent the confirmation email, we can process your
          application and will reply by email.
        </p>
        <dl className="confirm-email__facts">
          <div>
            <dt>Application UID</dt>
            <dd>{receipt.reference}</dd>
          </div>
          <div>
            <dt>Submitted</dt>
            <dd>{formatSubmitted(receipt.submittedAt)}</dd>
          </div>
        </dl>
        <button type="button" className="btn btn--outline" onClick={onResetAnother}>
          Send another application
        </button>
      </div>
    )
  }

  if (step === 'confirm' && receipt) {
    return (
      <ConfirmationStep
        job={job}
        values={values}
        receipt={receipt}
        sentChecked={sentChecked}
        onSentChange={setSentChecked}
        mailOpened={mailOpened}
        onMailOpen={() => setMailOpened(true)}
        onBack={onBackToForm}
        onFinish={onFinish}
        copied={copied}
        onCopy={copy}
      />
    )
  }

  return (
    <form className="card form-card form" noValidate onSubmit={onContinue}>
      <p className="field__hint apply-confirm-notice">
        To complete your application you must send a confirmation email from your own account on the next step. Applications
        without that email may not be processed.
      </p>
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

      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" {...bind('website')} />
      </div>

      {createError && <SubmitError message={createError} />}

      <button type="submit" className="btn btn--primary btn--block" disabled={creating}>
        {creating ? 'Saving application…' : (
          <>
            Continue to email confirmation <ArrowRight size={16} />
          </>
        )}
      </button>
    </form>
  )
}
