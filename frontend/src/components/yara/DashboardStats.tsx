interface DashboardStatsProps {
  activeJobs: number;
  totalApplicants: number;
  underReview: number;
  interviews: number;
}

function DashboardStats({ activeJobs, totalApplicants, underReview, interviews }: DashboardStatsProps) {
  const stats = [
    { label: 'الوظائف النشطة', count: activeJobs },
    { label: 'إجمالي المتقدمين', count: totalApplicants },
    { label: 'طلبات قيد الفحص', count: underReview },
    { label: 'مقابلات مجدولة', count: interviews },
  ];

  return (
    <section aria-label="ملخص الإحصائيات" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map(({ label, count }) => (
        <div key={label} className="rounded-xl border border-slate-700/60 bg-slate-800 px-4 py-3">
          <p className="text-xs text-slate-300 sm:text-sm">{label}</p>
          <p className="mt-1 text-2xl font-bold text-white">{count}</p>
        </div>
      ))}
    </section>
  );
}

export default DashboardStats;
