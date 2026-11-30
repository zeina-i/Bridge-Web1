import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'

const JOBS_API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1/jobs'

function Browse() {
  const [apiData, setApiData] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'jobs' | 'workers'>('jobs')
  const jobs = Array.isArray(apiData) ? apiData : Array.isArray(apiData?.value) ? apiData.value : []

  useEffect(() => {
    const getDataFromServer = async (): Promise<void> => {
      const response: Response = await fetch(JOBS_API_URL, {
        method: 'GET',
      })

      const data: any = await response.json()
      setApiData(data)
    }

    void getDataFromServer()
  }, [])

  return (
    <div className="min-h-screen bg-[#121221]" dir="rtl" lang="ar">
      <Navbar pageName="تصفح الوظائف" />
      <main className="mx-auto max-w-3xl p-4">
        <div className="mb-4 flex gap-2 rounded-lg bg-[#1e1e2e] p-1" role="tablist" aria-label="نوع التصفح">
          <button type="button" role="tab" aria-selected={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${activeTab === 'jobs' ? 'bg-[#bd93f9] text-[#411478]' : 'text-[#ccc3d3]'}`}>الوظائف المتاحة</button>
          <button type="button" role="tab" aria-selected={activeTab === 'workers'} onClick={() => setActiveTab('workers')} className={`flex-1 rounded-md px-3 py-2 text-sm font-semibold ${activeTab === 'workers' ? 'bg-[#bd93f9] text-[#411478]' : 'text-[#ccc3d3]'}`}>الحرفيون والمهنيون</button>
        </div>

        {activeTab === 'jobs' ? apiData === null ? (
          <p className="text-sm text-[#ccc3d3]">جاري تحميل بيانات API...</p>
        ) : (
          <div className="flex flex-col gap-4">
            {jobs.map((job: any) => (
              <article key={job.id} className="rounded-lg bg-[#1e1e2e] p-3">
                <h2 className="font-semibold">{job.title}</h2>
                <p className="mb-0 mt-2 text-sm text-[#ccc3d3]">{job.company}</p>
                <p className="mb-0 mt-2 text-xs text-[#ffafd7]">{job.status}</p>
                <p className="mb-0 mt-2 text-xs text-[#75d4e8]">{job.location}</p>
                <p className="mb-0 mt-2 text-xs text-[#ccc3d3]">{job.arrangement}</p>
                <p className="mb-0 mt-2 text-xs text-[#d7baff]">{job.pay}</p>
                <p className="mb-0 mt-2 text-xs text-[#ccc3d3]">{job.note}</p>
                <Button text="تفاصيل الوظيفة" className="mt-3" />
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-lg bg-[#1e1e2e] p-4 text-sm text-[#ccc3d3]">سنربط الحرفيين بالـ API في الخطوة التالية.</p>
        )}
      </main>
      <Footer compact />
    </div>
  )
}

export default Browse
