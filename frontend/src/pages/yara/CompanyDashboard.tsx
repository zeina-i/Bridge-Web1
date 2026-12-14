import Header from '../../components/yara/Header';
import CompanyInfo from '../../components/yara/CompanyInfo';
import DashboardStats from '../../components/yara/DashboardStats';
import Applicants from '../../components/yara/Applicants';
import Activity from '../../components/yara/Activity';
import QuickActions from '../../components/yara/QuickActions';
import Footer from '../../components/yara/Footer';
import company from '../../data/company';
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
  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans">
      <Header activePage="dashboard" />
      <main className="max-w-5xl mx-auto px-4 py-6">
        {props.loading && <p className="text-gray-300 mb-3">جاري تحميل البيانات...</p>}
        {props.error && <p className="text-red-300 mb-3">{props.error}</p>}
        <CompanyInfo company={company} />
        <DashboardStats activeJobs={props.activeJobs} totalApplicants={props.totalApplicants} underReview={props.underReview} interviews={props.interviews} onSelect={props.onSelect} />
        <Applicants applicants={props.applicants} jobs={props.jobs} onSelect={props.onSelect} onUpdate={props.onUpdate} />
        <Activity activities={props.activities} onSelect={props.onSelect} />
        <QuickActions />
      </main>
      <Footer />
    </div>
  );
}

export default CompanyDashboard;
