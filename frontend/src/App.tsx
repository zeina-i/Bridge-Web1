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
import PostJob from './pages/PostJob'
import { JOBS_API_URL, postListing } from './components/api'
import type { Job, JobDraft } from './types'

function HomePage() {
  const params = new URLSearchParams(window.location.search)

  if (params.get('page') === 'contact')
    return <Navigate to="/contact" replace />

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

async function publishJob(job: JobDraft, onSuccess: (savedJob: Job) => void) {
  const saved: Job | null = await postListing(JOBS_API_URL, {
    ...job,
    arrangement: job.contractType,
    pay: job.salary,
    note: job.description,
    status: 'active',
    createdAt: new Date().toISOString(),
  })
  if (!saved?.id) throw new Error('Publish failed')
  onSuccess(saved)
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
      <Route path="/post-job" element={<PostJob fromBrowse onPublish={publishJob} />} />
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

export default App

/* Original app routes, saved for after the evaluation.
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

export default App
*/
