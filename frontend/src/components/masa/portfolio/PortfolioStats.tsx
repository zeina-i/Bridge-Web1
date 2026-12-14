export default function PortfolioStats() {
  return (
    <div className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-slate-900 rounded-xl p-4 text-center">
        <h3 className="text-cyan-400 text-2xl font-bold">
          98%
        </h3>
        <p className="text-sm text-slate-400">
          معدل الجودة
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-4 text-center">
        <h3 className="text-cyan-400 text-2xl font-bold">
          12
        </h3>
        <p className="text-sm text-slate-400">
          مشروع
        </p>
      </div>

      <div className="bg-slate-900 rounded-xl p-4 text-center">
        <h3 className="text-cyan-400 text-2xl font-bold">
          04
        </h3>
        <p className="text-sm text-slate-400">
          شهادة
        </p>
      </div>
    </div>
  );
}