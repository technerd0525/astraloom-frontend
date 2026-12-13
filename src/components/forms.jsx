import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../site'

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

// Empty is allowed when the field is optional. A filled value must look like a
// phone number: optional leading +, then 8 to 15 digits, with spaces or dashes.
export function phoneError(value, required = false) {
  const text = String(value ?? '').trim()
  if (!text) return required ? 'Please enter your phone number.' : ''
  if (!/^\+?[0-9][0-9\s().-]*$/.test(text)) return 'Enter a phone number, like +1 (555) 555-0100.'
  const digits = text.replace(/\D/g, '').length
  if (digits < 8 || digits > 15) return 'A phone number needs 8 to 15 digits.'
  return ''
}

export const isUrl = (v) => {
  try {
    const u = new URL(v.trim())
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

const endpoint = import.meta.env.VITE_FORM_ENDPOINT

// Sends a form as JSON to VITE_FORM_ENDPOINT. Without an endpoint, development
// builds pretend it worked (and log the data), and production builds fail loudly.
export async function submitForm(formName, data) {
  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.info(`[${formName}] VITE_FORM_ENDPOINT not set; simulated submit:`, data)
      await new Promise((r) => setTimeout(r, 600))
      return
    }
    throw new Error('VITE_FORM_ENDPOINT is not configured')
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ form: formName, ...data }),
  })
  if (!res.ok) throw new Error(`Form submit failed with status ${res.status}`)
}

function readSaved(storageKey, initial) {
  if (!storageKey) return initial
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null')
    if (!saved || typeof saved !== 'object') return initial
    const next = { ...initial }
    for (const key of Object.keys(initial)) {
      if (key === 'resume') continue
      if (key in saved && typeof saved[key] === typeof initial[key]) next[key] = saved[key]
    }
    return next
  } catch {
    return initial
  }
}

export function useForm(initial, validate, storageKey) {
  const [values, setValues] = useState(() => readSaved(storageKey, initial))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [submitError, setSubmitError] = useState('')
  const lock = useRef(false)

  useEffect(() => {
    if (!storageKey || status === 'success') return
    const stored = { ...values }
    delete stored.resume
    sessionStorage.setItem(storageKey, JSON.stringify(stored))
  }, [storageKey, status, values])

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => {
      if (!e[name]) return e
      const next = { ...e }
      delete next[name]
      return next
    })
  }

  function bind(name) {
    const value = values[name]
    return {
      id: name,
      name,
      ...(typeof value === 'boolean' ? { checked: value } : { value }),
      onChange: (e) => setField(name, e.target.type === 'checkbox' ? e.target.checked : e.target.value),
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  async function handleSubmit(e, send) {
    e.preventDefault()
    if (lock.current) return
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }
    lock.current = true
    setStatus('submitting')
    setSubmitError('')
    try {
      await send(values)
      if (storageKey) sessionStorage.removeItem(storageKey)
      setStatus('success')
    } catch (err) {
      console.error(err)
      lock.current = false
      // Only API errors carry a message meant for the visitor.
      setSubmitError(err?.status ? err.message : '')
      setStatus('error')
    }
  }

  function reset() {
    lock.current = false
    if (storageKey) sessionStorage.removeItem(storageKey)
    setValues(initial)
    setErrors({})
    setSubmitError('')
    setStatus('idle')
  }

  return { values, errors, status, submitError, bind, setField, setErrors, handleSubmit, reset }
}

export function Field({ label, name, required, error, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export function ConsentCheckbox({ form }) {
  return (
    <div className="field">
      <label className="checkbox">
        <input type="checkbox" {...form.bind('consent')} />
        <span>
          I agree that {site.name} may use these details to reply to me, as described in the{' '}
          <Link to="/privacy" target="_blank" rel="noreferrer">
            privacy policy
          </Link>
          .
        </span>
      </label>
      {form.errors.consent && (
        <p className="field__error" id="consent-error">
          {form.errors.consent}
        </p>
      )}
    </div>
  )
}

export function SubmitError({ message }) {
  return (
    <p className="form-status form-status--error" role="alert">
      {message ? `${message} ` : 'Something went wrong and your message was not sent. '}
      Please try again, or email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
    </p>
  )
}
