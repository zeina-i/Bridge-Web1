import { Link } from 'react-router-dom';
import Button from '../../components/shared/Button';
import DashboardStats from '../../components/yara/DashboardStats';
import Applicants from '../../components/yara/Applicants';
import Activity from '../../components/yara/Activity';
import { getSession } from '../../utils/session';
import type { Activity as ActivityType, Applicant, ApplicantChange, Job, Selection } from '../../types';

interface CompanyDashboardProps {
  jobs: Job[];
  applicants: Applicant[];
  activities: ActivityType[];
  activeJobs: number;
  totalApplicants: number;
  underReview: number;
  interviews: number;
  loading: boolean;
  error: string;
  onSelect: (selection: Selection) => void;
  onUpdate: (id: string, changes: ApplicantChange) => void;
}

function CompanyDashboard(props: CompanyDashboardProps) {
  const companyName = getSession()?.fullName;
  const hasApplicants = props.applicants.length > 0;
  const hasActivities = props.activities.length > 0;
  const hasUpdates = hasApplicants || hasActivities;

  return (
    <div className="flex flex-1 flex-col bg-[#111829] text-white">
      <main className="mx-auto w-full max-w-5xl space-y-4 px-4 py-5">
        <header className="rounded-2xl border border-slate-700/60 bg-slate-800 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold sm:text-2xl">لوحة تحكم الشركة</h1>
              <p className="mt-2 text-sm text-slate-300">{companyName}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button to="/post-job" text="نشر وظيفة" className="bg-purple-600! text-white!" />
              <Link to="/applicants" className="rounded-lg border border-slate-500 px-4 py-2 text-sm font-semibold text-slate-100 hover:bg-slate-700">
                المتقدمين
              </Link>
            </div>
          </div>
        </header>
        {props.loading && <p role="status" className="text-sm text-gray-300">جاري تحميل البيانات...</p>}
        {props.error && <p role="alert" className="text-sm text-red-300">{props.error}</p>}
        <DashboardStats activeJobs={props.activeJobs} totalApplicants={props.totalApplicants} underReview={props.underReview} interviews={props.interviews} />
        {hasUpdates && (
          <div className={hasApplicants && hasActivities ? 'grid items-start gap-3 md:grid-cols-[3fr_2fr]' : ''}>
            {hasApplicants && <Applicants applicants={props.applicants} jobs={props.jobs} onSelect={props.onSelect} onUpdate={props.onUpdate} />}
            {hasActivities && <Activity activities={props.activities} onSelect={props.onSelect} />}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-sm">
          {!hasUpdates && !props.loading && !props.error && (
            <p className="text-[#ccc3d3]">ستظهر الطلبات والنشاطات هنا بعد نشر وظيفة.</p>
          )}
          <Link to="/contact" className="text-[#d7baff] hover:underline">تواصل مع دعم جسر</Link>
        </div>
      </main>
    </div>
  );
}

export default CompanyDashboard;
