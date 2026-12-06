import JobDetails from './pages/JobDetails'
import Browse from './pages/Browse'
import WorkerProfile from './pages/WorkerProfile'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import CVBuilder from './pages/CVBuilder'
import EditProfile from './pages/EditProfile'
import Portfolio from './pages/Portfolio'
import AICoach from './pages/AICoach'
import TargetCareer from './pages/TargetCareer'
import SkillAnalysis from './pages/SkillAnalysis'

function App() {
  const params = new URLSearchParams(window.location.search)
  if (params.get('page') === 'dashboard') return <Dashboard />
  if (params.get('page') === 'contact') return <Contact />
  if (params.get('page') === 'cvbuilder') return <CVBuilder />
  if (params.get('page') === 'editprofile') return <EditProfile />
  if (params.get('page') === 'portfolio') return <Portfolio />
  if (params.get('page') === 'aicoach') return <AICoach />
  if (params.get('page') === 'targetcareer') return <TargetCareer />
  if (params.get('page') === 'skillanalysis') return <SkillAnalysis />
  const jobId = params.get('job')
  const workerId = params.get('worker')
  if (workerId) return <WorkerProfile workerId={workerId} />
  return jobId ? <JobDetails jobId={jobId} /> : <Browse />
}

export default App