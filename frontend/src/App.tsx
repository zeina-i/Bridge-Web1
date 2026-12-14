import LandingPage from './pages/LandingPage'
import CategorySelection from './pages/CategorySelection'
import AdvancedSearch from './pages/AdvancedSearch'
import { useEffect, useState } from 'react'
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
import LoginRegister from './pages/LoginRegister'
import AICoach from './pages/AiCoach'
import TargetCareer from './pages/TargetCareer'
import SkillAnalysis from './pages/SkillAnalysis'
import ApplicantsPage from './pages/ApplicantManagement'
import CompanyDashboard from './components/yara/CompanyDashboard'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { JOBS_API_URL, postListing } from './components/api'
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

function AppRoutes() {
  const { pathname, search } = useLocation()
  const [filters, setFilters] = useState(emptyFilters)

  const jobsData = useJobs()
  const applicantsData = useApplicants()
  const jobs = jobsData.jobs
  const applicants = applicantsData.applicants

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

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
    onSuccess: (savedJob: Job, browseJobId?: string) => void
  ) {
    const newJob = await jobsData.publishJob(job)
    const browseSaved: { id?: string } | null = await postListing(JOBS_API_URL, {
      ...job,
      salary: newJob.salary,
      arrangement: newJob.contractType,
      pay: newJob.salary,
      note: newJob.description,
      status: 'active',
      createdAt: new Date().toISOString(),
    }).catch(() => null)
    onSuccess(newJob, browseSaved?.id)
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

  return (
    <div dir="rtl" lang="ar" className="flex min-h-dvh flex-col bg-[#121221] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[#e3e0f7]">
      <Navbar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/ai-coach" element={<AICoach />} />
          <Route path="/career-goal" element={<TargetCareer />} />
          <Route path="/skill-analysis" element={<SkillAnalysis />} />
          <Route path="/categories" element={<CategorySelection />} />
          <Route path="/search" element={<AdvancedSearch key={search} />} />
          <Route path="/browse" element={<Browse />} />
          <Route
            path="/dashboard"
            element={
              <div className="yara-portal flex flex-1 flex-col">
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
            }
          />
          <Route
            path="/post-job"
            element={
              <div className="yara-portal flex flex-1 flex-col">
                <PostJob fromBrowse onPublish={handlePublish} onSelect={handleSelect} />
              </div>
            }
          />
          <Route
            path="/applicants"
            element={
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
            }
          />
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
