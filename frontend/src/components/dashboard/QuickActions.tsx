export default function QuickActions() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-6">
      <h2 className="font-semibold mb-3">
        إجراءات سريعة
      </h2>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => (window.location.href = "?page=editprofile")}
          className="bg-cyan-600 p-2 rounded-lg"
        >
          تعديل الملف
        </button>

        <button
          onClick={() => (window.location.href = "?page=cvbuilder")}
          className="bg-cyan-600 p-2 rounded-lg"
        >
          إنشاء سيرة
        </button>
      </div>
    </div>
  );
}