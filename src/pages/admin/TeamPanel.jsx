import { useState } from 'react'
import { Field } from '../../components/forms'
import { adminCreateUser, adminListUsers, adminUpdateUser } from '../../api/client'
import { useAsync } from '../../hooks/useAsync'

const ROLES = ['RECRUITER', 'VIEWER', 'ADMIN']

export default function TeamPanel({ currentUserId, actorRole }) {
  const roles = actorRole === 'SUPER_ADMIN' ? ROLES : ['RECRUITER', 'VIEWER']
  const { data: users, error, loading, reload } = useAsync(() => adminListUsers(), [])
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'RECRUITER' })
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  async function create(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await adminCreateUser(form)
      setForm({ name: '', email: '', password: '', role: 'RECRUITER' })
      setMessage('Team member added.')
      reload()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function toggle(user) {
    setMessage('')
    try {
      await adminUpdateUser(user.id, { active: !user.active })
      reload()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <section className="admin-panel">
      <form className="form card form-card" onSubmit={create}>
        <h2 className="h3">Add a team member</h2>
        <div className="form-row">
          <Field label="Name" name="team-name" required>
            <input id="team-name" className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Email" name="team-email" required>
            <input id="team-email" className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
        </div>
        <div className="form-row">
          <Field label="Temporary password" name="team-password" required hint="At least 10 characters. Share it through a private channel.">
            <input
              id="team-password"
              className="input"
              type="password"
              required
              minLength={10}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </Field>
          <Field label="Role" name="team-role">
            <select id="team-role" className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Saving…' : 'Add member'}
        </button>
      </form>

      {message && <p className="admin-notice">{message}</p>}
      {loading && <p className="muted-note">Loading team…</p>}
      {error && <p className="form-status form-status--error">{error.message}</p>}

      {users?.length > 0 && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.active ? 'Active' : 'Inactive'}</td>
                  <td>
                    {user.id !== currentUserId && (
                      <button type="button" className="btn btn--outline btn--sm" onClick={() => toggle(user)}>
                        {user.active ? 'Deactivate' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
