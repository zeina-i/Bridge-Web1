import { Link } from 'react-router-dom';
import { formatDate } from "../../utils/format";
import ApplicantActions from "./ApplicantActions";
import StatusBadge from "./StatusBadge";
import type { Applicant, Job, Selection, UpdateProps } from '../../types';

interface ApplicantsProps extends UpdateProps {
  applicants: Applicant[];
  jobs: Job[];
  onSelect: (selection: Selection) => void;
}

function Applicants({ applicants, jobs, onSelect, onUpdate }: ApplicantsProps) {
  const cards = [];
  for (let index = 0; index < applicants.length && index < 3; index++) {
    const applicant = applicants[index];
    const applicantJob = jobs.find(job => job.id === applicant.jobId);
    cards[cards.length] = <div key={applicant.id} className="rounded-xl bg-slate-900 p-3">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <p className="text-gray-300">{applicant.name}</p>
            <h3 className="text-lg font-bold mt-2">{applicantJob ? applicantJob.title : 'وظيفة غير متاحة'}</h3>
            {applicant.match != null && <p className="text-gray-400 text-sm mt-2"><span className="text-purple-400">⚡</span> ملاءمة المهارات {applicant.match}%</p>}
            <div className="mt-2"><StatusBadge status={applicant.status}/></div>
          </div>
          <div className="min-w-0">
            <p className="text-gray-400 text-xs mb-2">تاريخ التقديم: {formatDate(applicant.appliedAt)}</p>
            <ApplicantActions applicant={applicant} onUpdate={onUpdate} compact/>
            <div className="flex flex-wrap gap-2 mt-2">
              <Link to="/applicants" onClick={() => onSelect({ jobId: applicant.jobId, applicantId: applicant.id })}
                className="text-xs text-cyan-300 hover:text-white underline">عرض الملف</Link>
              <Link to="/applicants" onClick={() => onSelect({ jobId: applicant.jobId })}
                className="text-xs text-gray-300 hover:text-white underline">عرض الطلبات لهذه الوظيفة</Link>
            </div>
          </div>
        </div>
      </div>;
  }
  if (cards.length === 0) {
    cards[cards.length] = <p key="empty" className="rounded-xl bg-[#141320] px-3 py-4 text-sm text-[#ccc3d3]">لا توجد طلبات حتى الآن.</p>;
  }
  return (
    <section className="min-w-0 space-y-3 rounded-2xl border border-slate-700/60 bg-slate-800 p-4" aria-labelledby="latest-applicants-title">
      <h2 id="latest-applicants-title" className="text-base font-bold">أحدث طلبات التقديم</h2>
      {cards}
    </section>
  );
}

export default Applicants;
