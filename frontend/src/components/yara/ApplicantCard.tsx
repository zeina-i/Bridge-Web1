import { formatDate } from "../../utils/format";
import ApplicantActions from "./ApplicantActions";
import StatusBadge from "./StatusBadge";
import type { Applicant, Job, UpdateProps } from '../../types';

interface ApplicantCardProps extends Partial<UpdateProps> {
  applicant: Applicant;
  job?: Job;
}

function ApplicantCard({ applicant, job, onUpdate }: ApplicantCardProps) {
  const skills = [];
  for (const skill of applicant.skills) {
    skills[skills.length] = <li key={skill} dir="auto" className="bg-slate-700 px-3 py-1 rounded-lg text-sm">{skill}</li>;
  }
  return <article className="bg-slate-800 rounded-xl p-4 sm:p-5 mt-6" aria-label={applicant.name}>
    <div className="flex flex-col sm:flex-row justify-between gap-4">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#F5F0E8] flex items-center gap-3">
          <span aria-hidden="true" className="shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-cyan-300 bg-slate-700 flex items-center justify-center text-cyan-300">
            {applicant.name.trim()[0]}
          </span>
          {applicant.name}
        </h2>
        <div className="mt-3"><StatusBadge status={applicant.status}/></div>
      </div>
      <div className="bg-slate-700 text-purple-300 w-full sm:w-72 shrink-0 px-5 py-4 rounded-xl flex items-center gap-4">
        <span className="text-4xl" aria-hidden="true">🎯</span>
        <div>
          {applicant.match != null && <p className="text-xl font-bold">نسبة التطابق {applicant.match}%</p>}
          <p className="text-sm text-gray-300 mt-3">تاريخ التقديم: {formatDate(applicant.appliedAt, true)}</p>
        </div>
      </div>
    </div>
    <dl className="mt-4 space-y-2">
      <div><dt className="inline text-gray-400">التخصص: </dt><dd className="inline">{applicant.specialty || 'غير محدد'}</dd></div>
      <div><dt className="inline text-gray-400">المؤهل العلمي: </dt><dd className="inline">{applicant.qualification || 'غير محدد'}</dd></div>
      {applicant.university && <div><dt className="inline text-gray-400">الجامعة: </dt><dd className="inline">{applicant.university}</dd></div>}
      {applicant.experience && <div><dt className="inline text-gray-400">الخبرة: </dt><dd className="inline">{applicant.experience}</dd></div>}
      {applicant.email && <div><dt className="inline text-gray-400">البريد: </dt><dd className="inline break-all" dir="ltr">{applicant.email}</dd></div>}
      {applicant.portfolio && /^https?:\/\//i.test(applicant.portfolio) && <div><dt className="inline text-gray-400">السيرة أو معرض الأعمال: </dt><dd className="inline"><a href={applicant.portfolio} target="_blank" rel="noreferrer" className="text-purple-300 underline">فتح الرابط</a></dd></div>}
      {applicant.message && <div><dt className="text-gray-400">رسالة المتقدم:</dt><dd className="whitespace-pre-wrap break-words">{applicant.message}</dd></div>}
      <div><dt className="inline text-gray-400">الوظيفة المتقدم لها: </dt><dd className="inline">{job?.title || 'غير متاحة'}</dd></div>
      <div><dt className="text-gray-400">المهارات:</dt><dd><ul className="flex flex-wrap gap-2 mt-2">
        {skills}
      </ul></dd></div>
    </dl>
    {applicant.status === 'interview' && <p className="text-cyan-300 mt-4">موعد المقابلة: <time dateTime={applicant.interviewAt || undefined}>{formatDate(applicant.interviewAt, true)}</time></p>}
    {onUpdate && <ApplicantActions applicant={applicant} onUpdate={onUpdate}/>}
  </article>;
}
export default ApplicantCard;
