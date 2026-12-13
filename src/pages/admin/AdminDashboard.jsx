import { useState } from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router-dom'
import { ExternalLink, LogOut } from 'lucide-react'
import Logo from '../../components/Logo'
import { usePageTitle } from '../../components/ui'
import { getStats, logout } from '../../api/client'
import { useAsync } from '../../hooks/useAsync'
import ScrollEdges from '../../components/admin/ScrollEdges'
import ApplicantsPanel from './ApplicantsPanel'
import JobsPanel from './JobsPanel'
import TeamPanel from './TeamPanel'
import '../../styles/admin.css'

const TABS = [
  { id: 'applicants', label: 'Applicants' },
  { id: 'jobs', label: 'Job posts' },
]

function Stats({ stats }) {
  const apps = stats?.applications
  const items = [
    { label: 'Open jobs', value: stats?.jobs?.open ?? 0 },
    { label: 'Total applicants', value: apps?.total ?? 0 },
    { label: 'New (unreviewed)', value: apps?.byStatus?.new ?? 0 },
    { label: 'Last 7 days', value: apps?.lastWeek ?? 0 },
    { label: 'Email confirmed', value: apps?.emailConfirmed ?? 0 },
    { label: 'Email pending', value: apps?.emailPending ?? 0 },
  ]
  return (
    <div className="admin-stats">
      {items.map((s) => (
        <div key={s.label} className="card card--compact admin-stat">
          <span className="label">{s.label}</span>
          <strong>{stats ? s.value : '–'}</strong>
        </div>
      ))}
    </div>
  )
}

export default function AdminDashboard() {
  usePageTitle('Dashboard')
  const { admin } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const [jobFilter, setJobFilter] = useState('')
  const tabs = admin.role === 'ADMIN' || admin.role === 'SUPER_ADMIN' ? [...TABS, { id: 'team', label: 'Team' }] : TABS
  const tab = tabs.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'applicants'
  const stats = useAsync(() => getStats(jobFilter ? { job: jobFilter } : {}), [jobFilter])

  return (
    <div className="admin">
      <header className="admin-bar">
        <div className="admin-container admin-bar__inner">
          <Logo showTagline={false} />
          <span className="admin-bar__title">Dashboard</span>
          <div className="admin-bar__actions">
            <span className="admin-bar__user">{admin.name || admin.email}</span>
            <Link to="/join" className="btn btn--outline btn--sm" target="_blank" rel="noreferrer">
              Careers page <ExternalLink size={14} />
            </Link>
            <button type="button" className="btn btn--secondary btn--sm" onClick={logout}>
              Sign out <LogOut size={14} />
            </button>
          </div>
        </div>
      </header>

      <main className="admin-container admin-main">
        <Stats stats={stats.data} />

        <div className="admin-tabs" role="tablist" aria-label="Dashboard sections">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className="chip chip--button"
              aria-pressed={tab === t.id}
              onClick={() => setParams({ tab: t.id })}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'applicants' && (
          <ApplicantsPanel job={jobFilter} onJobChange={setJobFilter} onChange={stats.reload} />
        )}
        {tab === 'jobs' && <JobsPanel onChange={stats.reload} />}
        {tab === 'team' && <TeamPanel currentUserId={admin.id} actorRole={admin.role} />}
      </main>
      <ScrollEdges />
    </div>
  )
}
