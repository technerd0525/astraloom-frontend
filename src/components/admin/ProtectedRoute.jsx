import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { getMe, isTokenValid } from '../../api/client'

// Guards admin pages. The signed-in admin is passed to children via <Outlet context>.
export default function ProtectedRoute() {
  const location = useLocation()
  const navigate = useNavigate()
  const [admin, setAdmin] = useState(null)
  const hasToken = isTokenValid()

  useEffect(() => {
    const onLogout = () => navigate('/admin', { replace: true })
    window.addEventListener('astraloom:logout', onLogout)
    return () => window.removeEventListener('astraloom:logout', onLogout)
  }, [navigate])

  useEffect(() => {
    if (!hasToken) return
    getMe()
      .then(setAdmin)
      .catch(() => navigate('/admin', { replace: true }))
  }, [hasToken, navigate])

  if (!hasToken) return <Navigate to="/admin" replace state={{ from: location.pathname + location.search }} />
  if (!admin) {
    return (
      <div className="admin-loading" role="status">
        Checking your session…
      </div>
    )
  }
  return <Outlet context={{ admin }} />
}
