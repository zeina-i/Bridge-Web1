import BottomNav from "../components/dashboard/BottomNav";

function Portfolio() {
  return (
    <div
      className="min-h-screen bg-slate-950 text-white p-4 pb-24"
      dir="rtl"
    >
      <h1 className="text-2xl font-bold mb-6">
        Portfolio
      </h1>

      <p className="text-slate-400">
        صفحة المشاريع قيد التطوير
      </p>

      <BottomNav activePage="portfolio" />
    </div>
  );
}

export default Portfolio;