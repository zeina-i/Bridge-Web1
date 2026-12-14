import LandingPage from './pages/LandingPage'
import CategorySelection from './pages/CategorySelection'
import AdvancedSearch from './pages/AdvancedSearch'
import { useEffect } from 'react'
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'

import JobDetails from './pages/JobDetails'
import Browse from './pages/Browse'
import WorkerProfile from './pages/WorkerProfile'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import CVBuilder from './pages/CVBuilder'
import EditProfile from './pages/EditProfile'
import Portfolio from './pages/Portfolio'

function HomePage() {
  const params = new URLSearchParams(window.location.search)
  if (params.get('page') === 'landing') return <LandingPage />
  if (params.get('page') === 'category') return <CategorySelection />
  if (params.get('page') === 'advanced') return <AdvancedSearch />

  if (params.get('page') === 'dashboard') return <Dashboard />
  if (params.get('page') === 'contact')
    return <Navigate to="/contact" replace />
  if (params.get('page') === 'cvbuilder') return <CVBuilder />
  if (params.get('page') === 'editprofile') return <EditProfile />
  if (params.get('page') === 'portfolio') return <Portfolio />

  const jobId = params.get('job')
  const workerId = params.get('worker')

  if (workerId)
    return (
      <Navigate
        to={`/workers/${encodeURIComponent(workerId)}`}
        replace
      />
    )

  if (jobId)
    return (
      <Navigate
        to={`/jobs/${encodeURIComponent(jobId)}`}
        replace
      />
    )

  if (params.get('tab') === 'workers')
    return <Navigate to="/browse?tab=workers" replace />

  return <Browse />
}

function JobRoute() {
  const { jobId = '' } = useParams()
  return <JobDetails key={jobId} jobId={jobId} />
}

function WorkerRoute() {
  const { workerId = '' } = useParams()
  return <WorkerProfile key={workerId} workerId={workerId} />
}

function AppRoutes() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/browse" element={<Browse />} />
      <Route path="/jobs/:jobId" element={<JobRoute />} />
      <Route path="/workers/:workerId" element={<WorkerRoute />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Navigate to="/browse" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}

export default App;
