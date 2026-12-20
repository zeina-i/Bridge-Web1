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
  ApplicantFilters,
  Job,
  JobDraft,
  Selection,
} from './types'

import { accountPath, getSession, loginPath, type UserRole } from './utils/session'

const emptyFilters: ApplicantFilters = { jobId: '', status: '', applicantId: '', search: '' }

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

  const loading = jobsData.loading || applicantsData.loading
  const error = applicantsData.error || jobsData.error || ''
  const isDashboard = page === '/dashboard'
  let content

  if (isDashboard) {
    const stats = getStats(jobs, applicants)
    content = (
      <CompanyDashboard
        jobs={jobs}
        applicants={applicants}
        activities={makeActivities(jobs, applicants)}
        activeJobs={stats.activeJobs}
        totalApplicants={stats.totalApplicants}
        underReview={stats.underReview}
        interviews={stats.interviews}
        loading={loading}
        error={error}
        onSelect={handleSelect}
        onUpdate={applicantsData.changeStatus}
      />
    )
  } else if (page === '/post-job') {
    content = <PostJob onPublish={handlePublish} onSelect={handleSelect} />
  } else {
    content = (
      <ApplicantsPage
        jobs={jobs}
        applicants={applicants}
        onUpdate={applicantsData.changeStatus}
        filters={filters}
        onFiltersChange={setFilters}
        loading={loading}
        error={error}
      />
    )
  }

  return (
    <div className={`yara-portal flex flex-1 flex-col ${isDashboard ? 'min-h-0!' : ''}`}>
      {content}
    </div>
  )
}

function AppRoutes() {
  const { pathname, search } = useLocation()
  const user = getSession()
  const accountKey = user?.ownerId || user?.identifier
  const ownerId = user?.ownerId ?? ''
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
          <Route path="/" element={<LandingPage />} />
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
            <Route path="/dashboard" element={<EmployerPages key={ownerId} ownerId={ownerId} page="/dashboard" />} />
            <Route path="/post-job" element={<EmployerPages key={ownerId} ownerId={ownerId} page="/post-job" />} />
            <Route path="/applicants" element={<EmployerPages key={ownerId} ownerId={ownerId} page="/applicants" />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {(pathname === '/') && <Footer />}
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
