import { useEffect, useState } from 'react'
import { ArrowRight, Briefcase, CheckCircle2, FileText, Link2, User } from 'lucide-react'
import { PageHero, SectionHead, usePageTitle } from '../components/ui'
import {
  ConsentCheckbox,
  Field,
  SubmitError,
  isEmail,
  isUrl,
  submitForm,
  useForm,
} from '../components/forms'
import {
  availabilityOptions,
  experienceLevels,
  hiringSteps,
  openApplication,
  perks,
  roles,
} from '../data/careers'

const positions = [...roles, openApplication]

const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  location: '',
  position: '',
  experience: '',
  availability: availabilityOptions[0],
  skills: '',
  github: '',
  linkedin: '',
  portfolio: '',
  coverLetter: '',
  consent: false,
}

function validate(v) {
  const e = {}
  if (!v.firstName.trim()) e.firstName = 'Please enter your first name.'
  if (!v.lastName.trim()) e.lastName = 'Please enter your last name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!isEmail(v.email)) e.email = 'Please enter a valid email address.'
  if (!v.position) e.position = 'Please choose a position.'
  if (!v.experience) e.experience = 'Please choose your experience level.'
  if (!v.availability) e.availability = 'Please choose your availability.'
  if (!v.skills.trim()) e.skills = 'Please list a few of your technical skills.'
  for (const key of ['github', 'linkedin', 'portfolio']) {
    if (v[key].trim() && !isUrl(v[key])) e[key] = 'Please enter a full URL starting with https://'
  }
  if (v.coverLetter.trim().length < 30) e.coverLetter = 'Please write at least a few sentences (30+ characters).'
  if (!v.consent) e.consent = 'Please agree so we can process your application.'
  return e
}

function ApplicationForm({ requested }) {
  const form = useForm(initialValues, validate)
  const { bind, errors, status, setField } = form

  useEffect(() => {
    if (requested) setField('position', requested.id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requested])

  if (status === 'success') {
    return (
      <div className="card form-card success-panel" role="status">
        <CheckCircle2 size={40} aria-hidden="true" />
        <h3>Application sent</h3>
        <p>Thanks for applying. We read every application and will reply by email.</p>
        <button type="button" className="btn btn--outline" onClick={form.reset}>
          Send another application
        </button>
      </div>
    )
  }

  return (
    <form
      className="card form-card form"
      noValidate
      onSubmit={(e) => form.handleSubmit(e, (values) => submitForm('job-application', values))}
    >
      <fieldset className="form-section">
        <legend>
          <User size={18} aria-hidden="true" /> Personal information
        </legend>
        <div className="form-row">
          <Field label="First name" name="firstName" required error={errors.firstName}>
            <input className="input" autoComplete="given-name" placeholder="Enter your first name" {...bind('firstName')} />
          </Field>
          <Field label="Last name" name="lastName" required error={errors.lastName}>
            <input className="input" autoComplete="family-name" placeholder="Enter your last name" {...bind('lastName')} />
          </Field>
        </div>
        <div className="form-row">
          <Field label="Email address" name="email" required error={errors.email}>
            <input className="input" type="email" autoComplete="email" placeholder="your.email@example.com" {...bind('email')} />
          </Field>
          <Field label="Phone number" name="phone" error={errors.phone}>
            <input className="input" type="tel" autoComplete="tel" placeholder="+63 900 000 0000" {...bind('phone')} />
          </Field>
        </div>
        <Field label="Location" name="location" error={errors.location}>
          <input className="input" autoComplete="address-level2" placeholder="City, Country" {...bind('location')} />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <Briefcase size={18} aria-hidden="true" /> Professional information
        </legend>
        <div className="form-row">
          <Field label="Desired position" name="position" required error={errors.position}>
            <select className="input" {...bind('position')}>
              <option value="">Select a position</option>
              {positions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Years of experience" name="experience" required error={errors.experience}>
            <select className="input" {...bind('experience')}>
              <option value="">Select experience level</option>
              {experienceLevels.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="form-row">
          <Field label="Availability" name="availability" required error={errors.availability}>
            <select className="input" {...bind('availability')}>
              {availabilityOptions.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
          <Field label="Technical skills" name="skills" required error={errors.skills}>
            <input className="input" placeholder="React, Node.js, Python, AWS, etc." {...bind('skills')} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <Link2 size={18} aria-hidden="true" /> Portfolio &amp; links
        </legend>
        <Field label="GitHub profile" name="github" error={errors.github}>
          <input className="input" type="url" placeholder="https://github.com/yourusername" {...bind('github')} />
        </Field>
        <Field label="LinkedIn profile" name="linkedin" error={errors.linkedin}>
          <input className="input" type="url" placeholder="https://linkedin.com/in/yourprofile" {...bind('linkedin')} />
        </Field>
        <Field label="Portfolio website" name="portfolio" error={errors.portfolio}>
          <input className="input" type="url" placeholder="https://yourportfolio.com" {...bind('portfolio')} />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <FileText size={18} aria-hidden="true" /> Cover letter
        </legend>
        <Field
          label="Tell us about yourself and why you want to join AstraLoom"
          name="coverLetter"
          required
          error={errors.coverLetter}
        >
          <textarea
            className="input"
            rows={6}
            placeholder="Share your passion for technology, relevant experience, and what you can bring to our team..."
            {...bind('coverLetter')}
          />
        </Field>
        <ConsentCheckbox form={form} />
      </fieldset>

      {status === 'error' && <SubmitError />}

      <button type="submit" className="btn btn--primary btn--block" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Submit application'} <ArrowRight size={16} />
      </button>
    </form>
  )
}

export default function JoinUs() {
  usePageTitle('Join us')
  const [requested, setRequested] = useState(null)

  function applyFor(position) {
    // A new object each time so choosing the same role twice still updates the form.
    setRequested({ id: position.id })
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
  }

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
            {roles.map((role) => (
              <article key={role.id} className="card role">
                <div>
                  <h3>{role.title}</h3>
                  <ul className="tags">
                    {role.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p>{role.description}</p>
                </div>
                <button
                  type="button"
                  className={`btn ${role.primary ? 'btn--primary' : 'btn--outline'}`}
                  onClick={() => applyFor(role)}
                >
                  {role.cta} {role.primary && <ArrowRight size={16} />}
                </button>
              </article>
            ))}
            <article className="card role role--muted">
              <div>
                <h3>Don't see your role?</h3>
                <p>
                  Send us an application and tell us what you are good at. We are always glad to meet talented
                  developers and designers.
                </p>
              </div>
              <button type="button" className="btn btn--outline" onClick={() => applyFor(openApplication)}>
                Apply now
              </button>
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
              eyebrow="Apply"
              title="Join our team"
              lead="Tell us about yourself and the work you enjoy. Fields marked * are required."
            />
            <ApplicationForm requested={requested} />
          </div>
        </div>
      </section>
    </>
  )
}
