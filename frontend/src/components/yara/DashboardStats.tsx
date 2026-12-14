import { Link } from 'react-router-dom';
import type { Selection } from '../../types';

interface DashboardStatsProps {
  activeJobs: number;
  totalApplicants: number;
  underReview: number;
  interviews: number;
  onSelect: (selection: Selection) => void;
}

function DashboardStats({ activeJobs, totalApplicants, underReview, interviews, onSelect }: DashboardStatsProps) {
  return (
    <section id="stats" aria-label="ملخص إحصائيات النظام">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
        <Link to="/applicants" onClick={() => onSelect({})} className="bg-slate-800 p-4 rounded-xl text-right hover:ring-1 hover:ring-purple-400">
          <p className="text-gray-300 text-sm">الوظائف النشطة</p>
          <p className="text-2xl font-bold mt-2 text-white">{activeJobs}</p>
        </Link>
        <Link to="/applicants" onClick={() => onSelect({})} className="bg-slate-800 p-4 rounded-xl text-right hover:ring-1 hover:ring-purple-400">
          <p className="text-gray-300 text-sm">إجمالي المتقدمين</p>
          <p className="text-2xl font-bold mt-2 text-white">{totalApplicants}</p>
        </Link>
        <Link to="/applicants" onClick={() => onSelect({ status: 'pending' })} className="bg-slate-800 p-4 rounded-xl text-right hover:ring-1 hover:ring-purple-400">
          <p className="text-gray-300 text-sm">طلبات قيد الفحص</p>
          <p className="text-2xl font-bold mt-2 text-white">{underReview}</p>
        </Link>
        <Link to="/applicants" onClick={() => onSelect({ status: 'interview' })} className="bg-slate-800 p-4 rounded-xl text-right hover:ring-1 hover:ring-purple-400">
          <p className="text-gray-300 text-sm">مقابلات مجدولة</p>
          <p className="text-2xl font-bold mt-2 text-white">{interviews}</p>
        </Link>
      </div>
    </section>
  );
}

export default DashboardStats;