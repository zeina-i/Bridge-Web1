


type DashboardStatsProps = {
  activeJobs: number;
  totalApplicants: number;
  underReview: number;
  interviews: number;
};

function DashboardStats({
  activeJobs,
  totalApplicants,
  underReview,
  interviews
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 mt-5">
      <div className="bg-slate-800 p-4 rounded-xl">
        <span className="text-2xl font-bold text-purple-400">{activeJobs}</span>
        <p className="text-gray-300 text-sm mt-2">الوظائف النشطة</p>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl">
        <span className="text-2xl font-bold text-purple-400">{totalApplicants}</span>
        <p className="text-gray-300 text-sm mt-2">إجمالي المتقدمين</p>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl">
        <span className="text-2xl font-bold text-purple-400">{underReview}</span>
        <p className="text-gray-300 text-sm mt-2">طلبات قيد الفحص</p>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl">
        <span className="text-2xl font-bold text-purple-400">{interviews}</span>
        <p className="text-gray-300 text-sm mt-2">مقابلات مجدولة</p>
      </div>
    </div>
  );
}

export default DashboardStats;
