import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/admin/ProtectedRoute'
import Home from './pages/Home'
import Services from './pages/Services'
import Process from './pages/Process'
import Work from './pages/Work'
import CaseStudy from './pages/CaseStudy'
import About from './pages/About'
import JoinUs from './pages/JoinUs'
import JobDetail from './pages/JobDetail'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import NotFound from './pages/NotFound'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="process" element={<Process />} />
        <Route path="work" element={<Work />} />
        <Route path="work/:slug" element={<CaseStudy />} />
        <Route path="about" element={<About />} />
        <Route path="join" element={<JoinUs />} />
        <Route path="join/:slug" element={<JobDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin" element={<AdminLogin />} />
      <Route path="admin" element={<ProtectedRoute />}>
        <Route path="dashboard" element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}
