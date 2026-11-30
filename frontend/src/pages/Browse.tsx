import { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import ListingCard from '../components/ListingCard'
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
              <ListingCard
                key={job.id}
                title={job.title}
                subtitle={job.company}
                badge={job.status}
                details={[
                  { text: job.location, color: 'text-[#75d4e8]' },
                  { text: job.arrangement, color: 'text-[#ccc3d3]' },
                  { text: job.pay, color: 'text-[#ffafd7]' },
                ]}
                note={job.note}
                footer={<PostingAge createdAt={job.createdAt} />}
                buttonText="تفاصيل الوظيفة"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {workers.map((worker: any) => (
              <ListingCard
                key={worker.id}
                title={worker.name}
                subtitle={worker.role}
                badge={worker.availability}
                details={[
                  { text: worker.city, color: 'text-[#75d4e8]' },
                  { text: <>التقييم: {worker.rating}</>, color: 'text-[#d7baff]' },
                ]}
                buttonText="عرض الملف"
              />
            ))}
          </div>
        )}
      </main>
      <Footer/>
    </div>
  )
}

export default Browse
