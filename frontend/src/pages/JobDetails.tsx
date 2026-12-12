import Icon from '../components/Icon'
import PageLayout from '../components/PageLayout'
import { JOBS_API_URL } from '../components/api'
import { textList } from '../components/listings'
import { useApiData } from '../components/useApiData'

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
    responsibilities?: string | string[]
    skills?: string | string[]
    benefits?: string | string[]
  }
}

function JobDetails({ jobId }: { jobId: string }) {
  const job = useApiData<JobDetailsProps['job']>(`${JOBS_API_URL}/${encodeURIComponent(jobId)}`)
  return (
    <PageLayout title="تفاصيل الوظيفة" backTo="/browse" backText="الرجوع للوظائف">
      {job
        ? <JobContent job={job} />
        : <p role="status">{job === undefined ? 'جاري تحميل الوظيفة...' : 'لا توجد وظيفة لعرضها.'}</p>}
    </PageLayout>
  )
}

function JobContent({ job }: JobDetailsProps) {
  const panel = 'rounded-lg bg-[#1e1e2e] p-4'
  const details = [
    ['الموقع', job.location, 'location'],
    ['الراتب', job.pay, 'payment'],
    ['نوع العقد', job.arrangement, 'clock'],
    ['تاريخ النشر', job.createdAt ? new Date(job.createdAt).toLocaleDateString('ar') : '', 'history'],
  ]
  const sections = [
    { title: 'المهام والمسؤوليات', items: textList(job.responsibilities), icon: 'checklist' },
    { title: 'المتطلبات والمهارات', items: textList(job.skills), icon: 'code' },
    { title: 'مميزات العمل والبيئة', items: textList(job.benefits), icon: 'star' },
  ]

  return (
    <>
      <section className={panel}>
        <div className="flex items-start justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold"><Icon name="terminal" size={24} />{job.company}</p>
          {job.status && <span className="rounded bg-[#333344] px-2 py-1 text-xs text-[#75d4e8]">{job.status}</span>}
        </div>
        <h1 className="mt-4 text-xl font-bold">{job.title}</h1>
        <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {details.map(([label, value, icon]) => (
            <div key={label} className="flex items-center gap-3 rounded bg-[#1a1a2a] p-3">
              <Icon name={icon} />
              <div>
                <dt className="text-xs text-[#ccc3d3]">{label}</dt>
                <dd className="mt-1 text-sm">{value || 'غير محدد'}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className={panel}>
        <h2 className="flex items-center gap-2 font-semibold"><Icon name="info" />نبذة عن الوظيفة</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#ccc3d3]">{job.note || 'لم يُضف وصف لهذه الوظيفة بعد.'}</p>
        {job.experience && <p className="mt-3 text-sm text-[#75d4e8]">الخبرة المطلوبة: {job.experience}</p>}
      </section>

      {sections.map((section) => (
        <section key={section.title} className={panel}>
          <h2 className="flex items-center gap-2 font-semibold"><Icon name={section.icon} />{section.title}</h2>
          {section.items?.length ? (
            <ul className="mt-3 flex flex-col gap-2 text-sm text-[#ccc3d3]">
              {section.items.map((item, index) => <li key={index} className="flex items-start gap-2 rounded bg-[#1a1a2a] p-3 leading-6"><Icon name="check" className="mt-1" size={16} />{item}</li>)}
            </ul>
          ) : <p className="mt-3 text-sm text-[#ccc3d3]">لم تُضف هذه التفاصيل بعد.</p>}
        </section>
      ))}

    </>
  )
}

export default JobDetails
