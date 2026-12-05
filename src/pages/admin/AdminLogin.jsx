import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import Logo from '../../components/Logo'
import { Field } from '../../components/forms'
import { usePageTitle } from '../../components/ui'
import { isTokenValid, login } from '../../api/client'
import '../../styles/admin.css'

export default function AdminLogin() {
  usePageTitle('Admin sign in')
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const target = location.state?.from || '/admin/dashboard'
  if (isTokenValid()) return <Navigate to={target} replace />

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(email, password)
      navigate(target, { replace: true })
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-auth">
      <div className="admin-auth__box">
        <Link to="/" className="link-arrow back-link">
          <ArrowLeft size={14} /> Back to site
        </Link>
        <form className="card form-card form" onSubmit={onSubmit}>
          <Logo />
          <div className="admin-auth__title">
            <span className="icon-tile">
              <Lock size={18} aria-hidden="true" />
            </span>
            <div>
              <h1 className="h3">Admin sign in</h1>
              <p className="muted-note">Manage job posts and applicants.</p>
            </div>
          </div>
          <Field label="Email" name="email" required>
            <input
              id="email"
              className="input"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field label="Password" name="password" required>
            <input
              id="password"
              className="input"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          {error && (
            <p className="form-status form-status--error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  )
}
