import Button from '../../components/shared/Button'
import Icon from '../../components/shared/Icon'
import PageLayout from '../../components/shared/PageLayout'
import WorkerPortfolio, { type Worker } from '../../components/yazan/WorkerPortfolio'
import { WORKERS_API_URL } from '../../api/api'
import { phoneLink } from '../../components/yazan/contactLinks'
import { textList } from '../../components/shared/listings'
import { useApiRequest } from '../../hooks/useApiData'

function WorkerProfile({ workerId }: { workerId: string }) {
  const { data: worker, loading, error } = useApiRequest<Worker>(`${WORKERS_API_URL}/${encodeURIComponent(workerId)}`)
  return (
    <PageLayout title="الملف المهني" backTo="/browse?tab=workers" backText="الرجوع للمهنيين">
      {loading && <p role="status">جاري تحميل بيانات العامل...</p>}
      {error && <p role="status" className="text-[#ffb4ab]">تعذّر تحميل الملف. تأكد من الرابط وحاول مرة أخرى.</p>}
      {worker && <WorkerContent worker={worker} workerId={workerId} />}
    </PageLayout>
  )
}

function WorkerContent({ worker, workerId }: { worker: Worker; workerId: string }) {
  const panel = 'rounded-xl bg-[#1e1e2e] p-4'
  const skills = textList(worker.skills)
  const phone = phoneLink(worker.phone)
  const email = typeof worker.email === 'string' ? worker.email.trim() : ''
  const metrics = [
    { label: 'سنوات خبرة', value: worker.experienceYears != null ? `${worker.experienceYears}+` : worker.experience || '—', icon: 'award' },
    { label: 'مشروع منجز', value: worker.completedProjects ?? '—', icon: 'check' },
    { label: 'نسبة الالتزام', value: worker.commitmentRate != null ? `${worker.commitmentRate}%` : '—', icon: 'clock' },
  ]

  return (
    <>
      <span dir="ltr" className="self-end rounded bg-[#292839] px-2 py-1 font-mono text-[10px] text-[#75d4e8]">ID: {workerId}</span>
      <section className="rounded-2xl bg-gradient-to-bl from-[#353049] via-[#252439] to-[#213340] p-4">
        <div className="flex items-start gap-3">
          {worker.avatar ? <img src={worker.avatar} alt={worker.name} className="size-20 shrink-0 rounded-xl object-cover sm:size-24" /> : <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-[#333344] text-2xl text-[#d7baff]">{worker.name?.charAt(0)}</div>}
          <div>
            <h1 className="text-lg font-bold sm:text-xl">{worker.name}</h1>
            <p className="mt-1 text-sm text-[#d7baff]">{worker.role}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              {worker.city && <span className="inline-flex items-center gap-1 text-[#ccc3d3]"><Icon name="location" size={15} />{worker.city}</span>}
              {worker.availability && <span className="rounded bg-[#121221]/60 px-2 py-1 text-[#75d4e8]">{worker.availability}</span>}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#121221]/25 p-3">
          <p className="flex flex-wrap items-center gap-2 text-xs">{Number(worker.rating) > 0 && Number(worker.rating) <= 5 ? <><Icon name="star" /><span className="text-xl font-bold">{worker.rating}</span>{(worker.reviewCount != null || worker.reviews) && <span className="text-[#ccc3d3]">({worker.reviewCount ?? worker.reviews?.length} تقييم)</span>}</> : 'لا توجد تقييمات بعد'}</p>
          {worker.verified && <span className="inline-flex items-center gap-1 text-xs text-[#75d4e8]"><Icon name="shield" size={16} />هوية وخدمة موثقة</span>}
        </div>
      </section>
      <dl className="grid grid-cols-3 gap-2">
        {metrics.map(({ label, value, icon }) => (
          <div key={label} className="flex flex-col items-center justify-center rounded-xl bg-[#1e1e2e] p-2 text-center sm:p-3">
            <Icon name={icon} />
            <dt className="order-last mt-1 text-xs text-[#ccc3d3]">{label}</dt>
            <dd className="text-lg font-bold text-[#d7baff]">{value}</dd>
          </div>
        ))}
      </dl>
      <section className={panel}>
        <h2 className="flex items-center gap-2 font-semibold"><Icon name="briefcase" />نبذة مهنية</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#ccc3d3]">{worker.bio || 'لم تُضف نبذة مهنية بعد.'}</p>
      </section>
      <section className={panel}>
        <div className="flex items-center justify-between gap-2"><h2 className="flex items-center gap-2 font-semibold"><Icon name="bolt" />المهارات والخدمات</h2><span className="text-xs text-[#ccc3d3]">{skills.length} تخصصات</span></div>
        {skills.length ? <ul className="mt-3 flex flex-wrap gap-2">{skills.map((skill, index) => <li key={index} className="rounded bg-[#0d0d1c] px-3 py-2 text-sm text-[#75d4e8]">{skill}</li>)}</ul> : <p className="mt-3 text-sm text-[#ccc3d3]">لم تُضف مهارات بعد.</p>}
      </section>
      <WorkerPortfolio projects={worker.projects} reviews={worker.reviews} />
      {email || phone ? <div className="flex flex-wrap gap-2 rounded-2xl bg-[#292839] p-2">
        {email && <Button text="راسل الحرفي" icon="mail" onClick={() => { window.location.href = `mailto:${encodeURIComponent(email)}` }} className="flex-1 bg-[#1e1e2e]! text-[#d7baff]!" />}
        {phone && <Button text="اتصل بالحرفي" icon="phone" onClick={() => { window.location.href = `tel:${phone}` }} className="flex-1" />}
      </div> : <p className="rounded-xl bg-[#1e1e2e] p-4 text-sm text-[#ccc3d3]">لم يضف الحرفي وسيلة تواصل بعد.</p>}
    </>
  )
}

export default WorkerProfile
