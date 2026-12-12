import StatsCard from "../components/dashboard/StatsCard";
import QuickActions from "../components/dashboard/QuickActions";
import BottomNav from "../components/dashboard/BottomNav";

export default function Dashboard() {
  return (
    <div
      className="min-h-screen bg-slate-950 text-white pb-24 p-4"
      dir="rtl"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>
        <p className="text-slate-400 text-sm">
          نظرة سريعة على حسابكِ ومشاريعكِ
        </p>
      </header>


      <section className="grid grid-cols-2 gap-3 mb-6">
        <StatsCard
          title="المشاريع النشطة"
          value="0"
        />

        <StatsCard
          title="السيرة الذاتية"
          value="جاهزة"
        />
      </section>

      <QuickActions />

      <BottomNav activePage="dashboard" />
    </div>
  );
}