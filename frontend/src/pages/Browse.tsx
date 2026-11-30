import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const JOBS_API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1/jobs'
const WORKERS_API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1/workers'

async function getDataFromServer(url: string) {
  const response = await fetch(url,{ 
    method: 'GET' }
    )
  return response.json()
}

// function for the time since the job was posted
function PostingAge({ createdAt }: { createdAt?: string }) {
  if (!createdAt) return null

  const postedAt = Date.parse(createdAt)
  if (Number.isNaN(postedAt)) return null

  const daysAgo = Math.max(0, Math.floor((Date.now() - postedAt) / 86400000))
  const age = new Intl.RelativeTimeFormat('ar', { numeric: 'auto' }).format(-daysAgo, 'day')

  return <time dateTime={createdAt} className="text-xs text-[#ccc3d3]">أُضيفت {age}</time>
}

function Browse() {
  const [apiData, setApiData] = useState<any>(null)
  const [workersData, setWorkersData] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'jobs' | 'workers'>('jobs')
  const jobs = Array.isArray(apiData) ? apiData : Array.isArray(apiData?.value) ? apiData.value : []
  const workers = Array.isArray(workersData) ? workersData : Array.isArray(workersData?.value) ? workersData.value : []

  useEffect(() => {
    void getDataFromServer(JOBS_API_URL).then(setApiData)
  }, [])

  return (
    <div className="min-h-screen bg-[#121221]" dir="rtl" lang="ar">
      <Navbar pageName="تصفح الوظائف" />
      <main className="mx-auto max-w-3xl p-4">
        <div className="mb-4 flex gap-2 rounded-lg bg-[#1e1e2e] p-1" role="tablist" aria-label="نوع التصفح">
          <button type="button" role="tab" aria-selected={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${activeTab === 'jobs' ? 'bg-[#bd93f9] text-[#411478]' : 'text-[#ccc3d3]'}`}>الوظائف المتاحة</button>
          <button type="button" role="tab" aria-selected={activeTab === 'workers'} onClick={() => { setActiveTab('workers'); void getDataFromServer(WORKERS_API_URL).then(setWorkersData) }} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${activeTab === 'workers' ? 'bg-[#bd93f9] text-[#411478]' : 'text-[#ccc3d3]'}`}>الحرفيون والمهنيون</button>
        </div>

        {activeTab === 'jobs' ? apiData === null ? (
          <p className="text-sm text-[#ccc3d3]">جاري تحميل بيانات API...</p>
        ) : (
          <div className="flex flex-col gap-4">
            {jobs.map((job: any) => (
              <article key={job.id} className="rounded-lg bg-[#1e1e2e] p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[#e3e0f7]">{job.title}</h2>
                    <p className="mt-1 text-sm text-[#ccc3d3]">{job.company}</p>
                  </div>
                  <span className="rounded bg-[#333344] px-2 py-1 text-xs font-semibold text-[#75d4e8]">{job.status}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-lg bg-[#0d0d1c] px-2.5 py-1.5 text-[#75d4e8]">{job.location}</span>
                  <span className="rounded-lg bg-[#0d0d1c] px-2.5 py-1.5 text-[#ccc3d3]">{job.arrangement}</span>
                  <span className="rounded-lg bg-[#0d0d1c] px-2.5 py-1.5 text-[#ffafd7]">{job.pay}</span>
                </div>
                <p className="mb-0 mt-2 text-xs text-[#ccc3d3]">{job.note}</p>
                <div className="mt-3 flex justify-between">
                  <div><PostingAge createdAt={job.createdAt} /></div>
                  <Button text="تفاصيل الوظيفة" />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {workers.map((worker: any) => (
              <article key={worker.id} className="rounded-lg bg-[#1e1e2e] p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg font-semibold text-[#e3e0f7]">{worker.name}</h2>
                    <p className="mt-1 text-sm text-[#ccc3d3]">{worker.role}</p>
                  </div>
                  <span className="rounded bg-[#333344] px-2 py-1 text-xs font-semibold text-[#75d4e8]">{worker.availability}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-lg bg-[#0d0d1c] px-2.5 py-1.5 text-[#75d4e8]">{worker.city}</span>
                  <span className="rounded-lg bg-[#0d0d1c] px-2.5 py-1.5 text-[#d7baff]">التقييم: {worker.rating}</span>
                </div>
                <div className="mt-3 flex justify-end">
                  <Button text="عرض الملف" />
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer/>
    </div>
  )
}

export default Browse
