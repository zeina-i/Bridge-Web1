import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import { useEffect, useState } from 'react'

import { getDataFromServer, JOBS_API_URL } from '../components/api'

type JobDetailsProps = {
  job: {
    title: string
    company: string
    location: string
    arrangement: string
    pay: string
    createdAt?: string
    status?: string
    note?: string
    experience?: string
    responsibilities?: string[]
    skills?: string[]
    benefits?: string[]
  }
}

function JobDetails({ jobId }: { jobId: string }) {
  const [job, setJob] = useState<JobDetailsProps['job'] | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    async function loadJob() {
      const data = await getDataFromServer(`${JOBS_API_URL}/${encodeURIComponent(jobId)}`)
      setJob(data)
      setLoading(false)
    }
    loadJob()
  }, [jobId])
  if (loading) return <p dir="rtl" className="min-h-screen bg-[#121221] p-4 text-[#e3e0f7]">جاري تحميل الوظيفة...</p>
  if (!job) return <div dir="rtl" className="min-h-screen bg-[#121221] p-4 text-[#e3e0f7]"><p>لا توجد وظيفة لعرضها.</p><Button text="الرجوع للوظائف" onClick={() => window.location.assign(window.location.pathname)} /></div>
  const panel = 'rounded-lg bg-[#1e1e2e] p-4'
  const details = [
    ['الموقع', job.location],
    ['الراتب', job.pay],
    ['نوع العقد', job.arrangement],
    ['تاريخ النشر', job.createdAt ? new Date(job.createdAt).toLocaleDateString('ar') : ''],
  ]
  const sections = [
    { title: 'المهام والمسؤوليات', items: job.responsibilities },
    { title: 'المتطلبات والمهارات', items: job.skills },
    { title: 'مميزات العمل والبيئة', items: job.benefits },
  ]

  return (
    <div dir="rtl" lang="ar" className="flex min-h-screen flex-col bg-[#121221] text-[#e3e0f7]">
      <Navbar pageName="تفاصيل الوظيفة" />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-4">
        <div><Button text="الرجوع للوظائف" onClick={() => window.location.assign(window.location.pathname)} /></div>
        <section className={panel}>
          <div className="flex items-start justify-between gap-3">
            <p className="font-semibold">{job.company}</p>
            {job.status && <span className="rounded bg-[#333344] px-2 py-1 text-xs text-[#75d4e8]">{job.status}</span>}
          </div>
          <h1 className="mt-4 text-xl font-bold">{job.title}</h1>
          <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded bg-[#1a1a2a] p-3">
                <dt className="text-xs text-[#ccc3d3]">{label}</dt>
                <dd className="mt-1 text-sm">{value || 'غير محدد'}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={panel}>
          <h2 className="font-semibold">نبذة عن الوظيفة</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#ccc3d3]">{job.note || 'لم يُضف وصف لهذه الوظيفة بعد.'}</p>
          {job.experience && <p className="mt-3 text-sm text-[#75d4e8]">الخبرة المطلوبة: {job.experience}</p>}
        </section>

        {sections.map((section) => (
          <section key={section.title} className={panel}>
            <h2 className="font-semibold">{section.title}</h2>
            {section.items?.length ? (
              <ul className="mt-3 flex flex-col gap-2 text-sm text-[#ccc3d3]">
                {section.items.map((item, index) => <li key={index} className="rounded bg-[#1a1a2a] p-3 leading-6">{item}</li>)}
              </ul>
            ) : <p className="mt-3 text-sm text-[#ccc3d3]">لم تُضف هذه التفاصيل بعد.</p>}
          </section>
        ))}

      </main>
      <Footer />
    </div>
  )
}

export default JobDetails
