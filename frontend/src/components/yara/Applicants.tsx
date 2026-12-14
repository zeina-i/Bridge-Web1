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
    const applicantJob = jobs.filter(job => job.id === applicant.jobId)[0];
    cards[cards.length] = <div key={applicant.id} className="bg-slate-800 p-3 rounded-xl mt-3">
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
    cards[cards.length] = <p key="empty" className="text-gray-400 mt-3">لا توجد طلبات حتى الآن.</p>;
  }
  return (
    <section className="max-w-4xl mt-5" aria-labelledby="latest-applicants-title">
      <div className="flex justify-between items-center gap-3 mb-4">
        <h2 id="latest-applicants-title" className="text-lg font-bold">أحدث طلبات التقديم</h2>
        <Link to="/applicants" onClick={() => onSelect({})} className="text-purple-400 hover:text-purple-300 text-sm">عرض كل الطلبات</Link>
      </div>
      {cards}
    </section>
  );
}

export default Applicants;
