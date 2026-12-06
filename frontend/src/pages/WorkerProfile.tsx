import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import WorkerPortfolio from '../components/WorkerPortfolio'
import type { Worker } from '../components/WorkerPortfolio'

import { getDataFromServer, WORKERS_API_URL } from '../components/api'

function WorkerProfile({ workerId }: { workerId: string }) {
  const [worker, setWorker] = useState<Worker | null>(null)
  const [loading, setLoading] = useState(true)
  const backToWorkers = () => window.location.assign(`${window.location.pathname}?tab=workers`)

  useEffect(() => {
    async function loadWorker() {
      const data = await getDataFromServer(`${WORKERS_API_URL}/${encodeURIComponent(workerId)}`)
      setWorker(data)
      setLoading(false)
    }
    loadWorker()
  }, [workerId])

  if (loading) return <p dir="rtl" className="min-h-screen bg-[#121221] p-4 text-[#e3e0f7]">جاري تحميل بيانات العامل...</p>
  if (!worker) return <div dir="rtl" className="min-h-screen bg-[#121221] p-4 text-[#e3e0f7]"><p>لا يوجد ملف لعرضه.</p><Button text="الرجوع للمهنيين" onClick={backToWorkers} /></div>

  const panel = 'rounded-xl bg-[#1e1e2e] p-4'
  const skills = Array.isArray(worker.skills) ? worker.skills : worker.skills?.split(/[,،\n]/).map((skill) => skill.trim()).filter(Boolean) ?? []
  const metrics = [
    ['سنوات خبرة', worker.experienceYears != null ? `${worker.experienceYears}+` : worker.experience || '—'],
    ['مشروع منجز', worker.completedProjects ?? '—'],
    ['نسبة الالتزام', worker.commitmentRate != null ? `${worker.commitmentRate}%` : '—'],
  ]

  return (
    <div dir="rtl" lang="ar" className="flex min-h-screen flex-col bg-[#121221] text-[#e3e0f7]">
      <Navbar pageName="الملف المهني" />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 p-3 pb-8 sm:p-4">
        <div className="flex items-center justify-between gap-3"><Button text="الرجوع للمهنيين" onClick={backToWorkers} /><span dir="ltr" className="rounded bg-[#292839] px-2 py-1 font-mono text-[10px] text-[#75d4e8]">ID: {workerId}</span></div>
        <section className="rounded-2xl bg-gradient-to-bl from-[#353049] via-[#252439] to-[#213340] p-4">
          <div className="flex items-start gap-3">
            {worker.avatar ? <img src={worker.avatar} alt={worker.name} className="size-20 shrink-0 rounded-xl object-cover sm:size-24" /> : <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-[#333344] text-2xl text-[#d7baff]">{worker.name?.charAt(0)}</div>}
            <div>
              <h1 className="text-lg font-bold sm:text-xl">{worker.name}</h1>
              <p className="mt-1 text-sm text-[#d7baff]">{worker.role}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#ccc3d3]">{worker.city}</span>
                {worker.availability && <span className="rounded bg-[#121221]/60 px-2 py-1 text-[#75d4e8]">{worker.availability}</span>}
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#121221]/25 p-3">
            <p className="text-xs">{Number(worker.rating) > 0 ? <><span className="text-xl font-bold">{worker.rating}</span> <span className="text-[#ffafd7]">★</span> {(worker.reviewCount != null || worker.reviews) && <span className="text-[#ccc3d3]">({worker.reviewCount ?? worker.reviews?.length} تقييم)</span>}</> : 'لا توجد تقييمات بعد'}</p>
            {worker.verified && <span className="text-xs text-[#75d4e8]">هوية وخدمة موثقة</span>}
          </div>
        </section>
        <dl className="grid grid-cols-3 gap-2">
          {metrics.map(([label, value]) => <div key={label} className="flex flex-col items-center justify-center rounded-xl bg-[#1e1e2e] p-3 text-center"><dd className="text-lg font-bold text-[#d7baff]">{value}</dd><dt className="mt-1 text-xs text-[#ccc3d3]">{label}</dt></div>)}
        </dl>
        <section className={panel}>
          <h2 className="font-semibold">نبذة مهنية</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#ccc3d3]">{worker.bio || 'لم تُضف نبذة مهنية بعد.'}</p>
        </section>
        <section className={panel}>
          <div className="flex items-center justify-between gap-2"><h2 className="font-semibold">المهارات والخدمات</h2><span className="text-xs text-[#ccc3d3]">{skills.length} تخصصات</span></div>
          {skills.length ? <ul className="mt-3 flex flex-wrap gap-2">{skills.map((skill, index) => <li key={index} className="rounded bg-[#0d0d1c] px-3 py-2 text-sm text-[#75d4e8]">{skill}</li>)}</ul> : <p className="mt-3 text-sm text-[#ccc3d3]">لم تُضف مهارات بعد.</p>}
        </section>
        <WorkerPortfolio projects={worker.projects} reviews={worker.reviews} />
        <div className="flex gap-2 rounded-2xl bg-[#292839] p-2">
          <fieldset disabled={!worker.email} className="flex-1 disabled:opacity-40"><Button text="مراسلة" onClick={() => { if (worker.email) window.location.href = `mailto:${worker.email}` }} className="w-full bg-[#1e1e2e]! text-[#d7baff]!" /></fieldset>
          <fieldset disabled={!worker.phone} className="flex-[2] disabled:opacity-40"><Button text="طلب خدمة مباشر" onClick={() => { if (worker.phone) window.location.href = `tel:${worker.phone}` }} className="w-full" /></fieldset>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default WorkerProfile
