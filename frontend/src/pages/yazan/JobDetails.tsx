import Icon from '../../components/shared/Icon'
import JobApplicationForm from '../../components/yazan/JobApplicationForm'
import PageLayout from '../../components/shared/PageLayout'
import { JOBS_API_URL } from '../../api/api'
import { normalizeJob, textList, type JobListing } from '../../components/shared/listings'
import { useApiRequest } from '../../hooks/useApiData'

import Button from '../../components/shared/Button'
import { getSession, loginPath } from '../../utils/session'

function JobDetails({ jobId }: { jobId: string }) {
  const user = getSession()
  const { data: job, loading, error } = useApiRequest<JobListing>(`${JOBS_API_URL}/${encodeURIComponent(jobId)}`)
  return (
    <PageLayout title="تفاصيل الوظيفة" backTo="/browse" backText="الرجوع للوظائف">
      {loading && <p role="status">جاري تحميل الوظيفة...</p>}
      {error && <p role="status" className="text-[#ffb4ab]">تعذّر تحميل الوظيفة. تأكد من الرابط وحاول مرة أخرى.</p>}
      {job && <>
          <JobContent job={normalizeJob(job)} />
          {job.status === 'closed' ? <p className="rounded-lg bg-[#1e1e2e] p-4 text-sm">التقديم مغلق لهذه الوظيفة.</p> : !user ? <Button text="سجّل للتقديم على الوظيفة" to={loginPath('student', `/jobs/${encodeURIComponent(jobId)}`)} />
          : user.role === 'student' && <JobApplicationForm jobId={jobId} />}
        </>}
    </PageLayout>
  )
}

function JobContent({ job }: { job: JobListing }) {
  const panel = 'rounded-lg bg-[#1e1e2e] p-4'
  const details = [
    ['الموقع', job.location, 'location'],
    ['الراتب', job.pay, 'payment'],
    ['نوع العقد', job.arrangement, 'clock'],
    ['تاريخ النشر', job.createdAt ? new Date(job.createdAt).toLocaleDateString('ar') : '', 'history'],
  ] as const
  const sections = [
    { title: 'المهام والمسؤوليات', items: textList(job.responsibilities), icon: 'checklist' },
    { title: 'المتطلبات والمهارات', items: textList(job.skills), icon: 'code' },
    { title: 'مميزات العمل والبيئة', items: textList(job.benefits), icon: 'star' },
  ]

  return (
    <>
      <section className={panel}>
        <div className="flex items-start justify-between gap-3">
          <p className="flex items-center gap-2 font-semibold"><Icon name="terminal" size={24} />{job.company || 'جهة العمل غير محددة'}</p>
          {job.status && <span className="rounded bg-[#333344] px-2 py-1 text-xs text-[#75d4e8]">{job.status === 'active' ? 'متاحة' : job.status === 'closed' ? 'مغلقة' : job.status}</span>}
        </div>
        <h1 className="mt-4 text-xl font-bold">{job.title || 'تفاصيل الوظيفة'}</h1>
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
