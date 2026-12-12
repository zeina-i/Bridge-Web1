export default function LanguagesSection() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        اللغات
      </h2>

      <div className="space-y-2">
        <div className="bg-slate-800 rounded-lg p-3">
          العربية - اللغة الأم
        </div>

        <div className="bg-slate-800 rounded-lg p-3">
          الإنجليزية - متقدم
        </div>
      </div>
    </div>
  );
}