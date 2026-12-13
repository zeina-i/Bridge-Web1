import { useLocation } from 'react-router'
import JobDetails from './pages/JobDetails'
import Browse from './pages/Browse'
import WorkerProfile from './pages/WorkerProfile'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import CVBuilder from './pages/CVBuilder'
import EditProfile from './pages/EditProfile'
import Portfolio from './pages/Portfolio'
import AICoach from './pages/AiCoach'
import TargetCareer from './pages/TargetCareer'
import SkillAnalysis from './pages/SkillAnalysis'

function App() {
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const page = params.get('page')

  if (page === 'dashboard') return <Dashboard />
  if (page === 'contact') return <Contact />
  if (page === 'cvbuilder') return <CVBuilder />
  if (page === 'editprofile') return <EditProfile />
  if (page === 'portfolio') return <Portfolio />
  if (page === 'aicoach') return <AICoach />
  if (page === 'targetcareer') return <TargetCareer />
  if (page === 'skillanalysis') return <SkillAnalysis />

  const jobId = params.get('job')
  const workerId = params.get('worker')
  if (workerId) return <WorkerProfile workerId={workerId} />
  return jobId ? <JobDetails jobId={jobId} /> : <Browse />
}

export default App