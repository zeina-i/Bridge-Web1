export default function ProgressCard() {
  return (
    <div className="bg-slate-900 rounded-2xl p-4 mb-6">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold">
          جاهزية الملف الأكاديمي
        </h2>

        <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
          70%
        </span>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2 mb-4">
        <div className="bg-purple-400 h-2 rounded-full w-[70%]" />
      </div>

      <p className="text-sm text-slate-400 mb-4">
        تبقى قسم المهارات والمراجع للحصول على جاهزية كاملة.
      </p>

      <button className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg">
        معاينة وتحميل PDF
      </button>
    </div>
  );
}