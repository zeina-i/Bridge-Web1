import LandingPage from './pages/zeina/LandingPage'
import CategorySelection from './pages/zeina/CategorySelection'
import AdvancedSearch from './pages/zeina/AdvancedSearch'
import { useEffect, useState } from 'react'
import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom'

import JobDetails from './pages/yazan/JobDetails'
import Browse from './pages/yazan/Browse'
import WorkerProfile from './pages/yazan/WorkerProfile'
import Contact from './pages/yazan/Contact'
import Dashboard from './pages/masa/Dashboard'
import CVBuilder from './pages/masa/CVBuilder'
import EditProfile from './pages/masa/EditProfile'
import Portfolio from './pages/masa/Portfolio'
import PostJob from './pages/yara/PostJob'
import LoginRegister from './pages/zeina/LoginRegister'
import AICoach from './pages/moataz/AiCoach'
import TargetCareer from './pages/moataz/TargetCareer'
import SkillAnalysis from './pages/moataz/SkillAnalysis'
import ApplicantsPage from './pages/yara/ApplicantManagement'
import CompanyDashboard from './pages/yara/CompanyDashboard'
import BottomNav from './components/shared/BottomNav'
import Footer from './components/shared/Footer'
import Navbar from './components/shared/Navbar'
import { useJobs, useApplicants } from './hooks/useJisrData'
import { getStats } from './utils/format'
import { makeActivities } from './utils/activities'
import type {
  ApplicantChange,
  ApplicantFilters,
  Job,
  JobDraft,
  Selection,
} from './types'

import { accountPath, getSession, loginPath, type UserRole } from './utils/session'

const emptyFilters: ApplicantFilters = { jobId: '', status: '', applicantId: '', search: '' }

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
  login: '/login',
  register: '/login',
  aicoach: '/ai-coach',
  targetcareer: '/career-goal',
  skillanalysis: '/skill-analysis',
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

function RequireRole({ role }: { role: UserRole }) {
  const { pathname, search } = useLocation()
  const user = getSession()
  if (!user) return <Navigate to={loginPath(role, pathname + search)} replace />
  if (user.role !== role) return <Navigate to={accountPath(user.role)} replace />
  return <Outlet />
}

function EmployerPages({ ownerId, page }: { ownerId: string; page: string }) {
  const [filters, setFilters] = useState(emptyFilters)

  const jobsData = useJobs(ownerId)
  const jobs = jobsData.jobs
  const applicantsData = useApplicants(jobs)
  const applicants = applicantsData.applicants

  const activities = makeActivities(jobs, applicants)
  const stats = getStats(jobs, applicants)

  function handleSelect(selection: Selection) {
    setFilters({
      jobId: selection.jobId || '',
      status: selection.status || '',
      applicantId: selection.applicantId || '',
      search: '',
    })
  }

  async function handlePublish(
    job: JobDraft,
    onSuccess: (savedJob: Job) => void
  ) {
    const newJob = await jobsData.publishJob(job)
    onSuccess(newJob)
  }

  async function handleUpdate(applicantId: string, changes: ApplicantChange) {
    await applicantsData.changeStatus(applicantId, changes)
  }

  const loading = jobsData.loading || applicantsData.loading
  let error = ''
  if (jobsData.error) {
    error = jobsData.error
  }
  if (applicantsData.error) {
    error = applicantsData.error
  }

  if (page === "/dashboard") return (
    <div className="yara-portal flex flex-1 flex-col min-h-0!">
      <CompanyDashboard
        jobs={jobs}
        applicants={applicants}
        activities={activities}
        activeJobs={stats.activeJobs}
        totalApplicants={stats.totalApplicants}
        underReview={stats.underReview}
        interviews={stats.interviews}
        loading={loading}
        error={error}
        onSelect={handleSelect}
        onUpdate={handleUpdate}
      />
    </div>
  )
  if (page === "/post-job") return (
    <div className="yara-portal flex flex-1 flex-col">
      <PostJob onPublish={handlePublish} onSelect={handleSelect} />
    </div>
  )
  return (
    <div className="yara-portal flex flex-1 flex-col">
      <ApplicantsPage
        jobs={jobs}
        applicants={applicants}
        onUpdate={handleUpdate}
        filters={filters}
        onFiltersChange={setFilters}
        loading={loading}
        error={error}
      />
    </div>
  )
}

function AppRoutes() {
  const { pathname, search } = useLocation()
  const user = getSession()
  const accountKey = user?.ownerId || user?.identifier
  const [, refreshSession] = useState(0)
  useEffect(() => {
    function refresh(event: StorageEvent) {
      if (!event.key || event.key.startsWith('bridge')) refreshSession(value => value + 1)
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div dir="rtl" lang="ar" className="flex min-h-dvh flex-col bg-[#121221] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[#e3e0f7]">
      <Navbar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/categories" element={<CategorySelection />} />
          <Route path="/search" element={<AdvancedSearch key={search} />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/jobs/:jobId" element={<JobRoute />} />
          <Route path="/workers/:workerId" element={<WorkerRoute />} />
          <Route path="/contact" element={<Contact />} />
          <Route element={<RequireRole role="student" />}>
            <Route path="/ai-coach" element={<AICoach />} />
            <Route path="/career-goal" element={<TargetCareer />} />
            <Route path="/skill-analysis" element={<SkillAnalysis />} />
            <Route path="/account" element={<Dashboard key={accountKey} />} />
            <Route path="/account/edit" element={<EditProfile />} />
            <Route path="/account/cv" element={<CVBuilder key={accountKey} />} />
            <Route path="/account/portfolio" element={<Portfolio key={accountKey} />} />
          </Route>
          <Route element={<RequireRole role="employer" />}>
            {['/dashboard', '/post-job', '/applicants'].map(path => <Route key={path} path={path} element={<EmployerPages key={user?.ownerId} ownerId={user?.ownerId ?? ''} page={path} />} />)}
          </Route>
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
