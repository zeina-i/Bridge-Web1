import LandingPage from './pages/LandingPage'
import CategorySelection from './pages/CategorySelection'
import AdvancedSearch from './pages/AdvancedSearch'
import JobDetails from './pages/JobDetails'
import Browse from './pages/Browse'
import WorkerProfile from './pages/WorkerProfile'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import CVBuilder from './pages/CVBuilder'
import EditProfile from './pages/EditProfile'
import Portfolio from './pages/Portfolio'

function App() {
  const params = new URLSearchParams(window.location.search)
  if (params.get('page') === 'landing') return <LandingPage />
  if (params.get('page') === 'category') return <CategorySelection />
  if (params.get('page') === 'advanced') return <AdvancedSearch />
  if (params.get('page') === 'dashboard') return <Dashboard />
  if (params.get('page') === 'contact') return <Contact />
  if (params.get('page') === 'cvbuilder') return <CVBuilder />
  if (params.get('page') === 'editprofile') return <EditProfile />
  if (params.get('page') === 'portfolio') return <Portfolio />
  const jobId = params.get('job')
  const workerId = params.get('worker')
  if (workerId) return <WorkerProfile workerId={workerId} />
  return jobId ? <JobDetails jobId={jobId} /> : <Browse />
}

export default App