import JobDetails from './pages/JobDetails'
import Browse from './pages/Browse'
import WorkerProfile from './pages/WorkerProfile'
function App() {
  const params = new URLSearchParams(window.location.search)
  const jobId = params.get('job')
  const workerId = params.get('worker')
  if (workerId) return <WorkerProfile workerId={workerId} />
  return jobId ? <JobDetails jobId={jobId} /> : <Browse />
}

export default App
