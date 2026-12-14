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
import PostJob from './pages/PostJob'
import ApplicantsPage from './pages/ApplicantManagement'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { JOBS_API_URL, postListing } from './components/api'
import type { Job, JobDraft } from './types'

const legacyPages: Record<string, string> = {
  landing: '/',
  category: '/categories',
  categories: '/categories',
  advanced: '/search',
  'advanced-search': '/search',
  dashboard: '/account',
  cvbuilder: '/account/cv',
  editprofile: '/account/edit',
  portfolio: '/account/portfolio',
  browse: '/browse',
  contact: '/contact',
}

function HomePage() {
  const { search } = useLocation()
  const params = new URLSearchParams(search || (window.location.hash ? '' : window.location.search))
  const page = params.get('page') ?? ''
  const legacyPath = Object.hasOwn(legacyPages, page) ? legacyPages[page] : undefined

  if (legacyPath && legacyPath !== '/' && legacyPath !== '/browse')
    return <Navigate to={legacyPath} replace />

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

  if (legacyPath === '/browse') return <Navigate to="/browse" replace />

  return <LandingPage />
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
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div dir="rtl" lang="ar" className="flex min-h-dvh flex-col bg-[#121221] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[#e3e0f7]">
      <Navbar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategorySelection />} />
          <Route path="/search" element={<AdvancedSearch key={search} />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/post-job" element={<PostJob fromBrowse onPublish={publishJob} />} />
          <Route path="/applicants" element={<ApplicantsPage />} />
          <Route path="/jobs/:jobId" element={<JobRoute />} />
          <Route path="/workers/:workerId" element={<WorkerRoute />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/account" element={<Dashboard />} />
          <Route path="/account/edit" element={<EditProfile />} />
          <Route path="/account/cv" element={<CVBuilder />} />
          <Route path="/account/portfolio" element={<Portfolio />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {(pathname === '/' || pathname === '/contact') && <Footer />}
      <BottomNav />
    </div>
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
