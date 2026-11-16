import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { PageHero, usePageTitle } from '../components/ui'
import { ConsentCheckbox, Field, SubmitError, isEmail, submitForm, useForm } from '../components/forms'
import { services } from '../data/services'
import { site } from '../site'

const needs = [...services.map((s) => s.title), 'Something else']

const initialValues = {
  name: '',
  email: '',
  company: '',
  need: needs[0],
  message: '',
  consent: false,
}

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email.'
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 20) e.message = 'Please tell us a little more (20+ characters).'
  if (!v.consent) e.consent = 'Please agree so we can reply to you.'
  return e
}

function ContactForm() {
  const form = useForm(initialValues, validate)
  const { bind, errors, status } = form

  if (status === 'success') {
    return (
      <div className="card form-card success-panel" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>Message sent</h3>
        <p>Thanks for reaching out. We will reply within one business day.</p>
        <button type="button" className="btn btn--outline" onClick={form.reset}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      className="card form-card form"
      noValidate
      onSubmit={(e) => form.handleSubmit(e, (values) => submitForm('contact', values))}
    >
      <div className="form-row">
        <Field label="Full name" name="name" required error={errors.name}>
          <input className="input" autoComplete="name" placeholder="Your name" {...bind('name')} />
        </Field>
        <Field label="Work email" name="email" required error={errors.email}>
          <input className="input" type="email" autoComplete="email" placeholder="you@company.com" {...bind('email')} />
        </Field>
      </div>
      <div className="form-row">
        <Field label="Company (optional)" name="company" error={errors.company}>
          <input className="input" autoComplete="organization" placeholder="Company name" {...bind('company')} />
        </Field>
        <Field label="What do you need?" name="need" error={errors.need}>
          <select className="input" {...bind('need')}>
            {needs.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Tell us about your project" name="message" required error={errors.message}>
        <textarea
          className="input"
          rows={5}
          placeholder="What are you building, who is it for, and when do you need it?"
          {...bind('message')}
        />
      </Field>
      <ConsentCheckbox form={form} />

      {status === 'error' && <SubmitError />}

      <div>
        <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send message'} <ArrowRight size={16} />
        </button>
      </div>
    </form>
  )
}

export default function Contact() {
  usePageTitle('Contact')

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project"
        lead="Tell us what you want to build. We will reply with questions, ideas, and a suggested next step."
      />

      <section className="section section--flush-top section--last">
        <div className="container contact-grid">
          <ContactForm />

          <aside className="contact-side">
            <dl className="card info-list">
              <div>
                <dt className="label">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt className="label">Phone</dt>
                <dd>{site.phoneHref ? <a href={site.phoneHref}>{site.phone}</a> : site.phone}</dd>
              </div>
              <div>
                <dt className="label">Office</dt>
                <dd>{site.address}</dd>
              </div>
              <div>
                <dt className="label">Hours</dt>
                <dd>
                  {site.hours.map((line) => (
                    <span key={line} className="hours-line">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="card card--highlight">
              <h2 className="h3">What happens next</h2>
              <ol className="next-steps">
                <li>We read your message and reply within one business day.</li>
                <li>We set up a short discovery call.</li>
                <li>You receive a scope and estimate to review.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
