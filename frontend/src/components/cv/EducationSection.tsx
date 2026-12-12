export default function EducationSection() {
  return (
    <div className="bg-slate-900 rounded-2xl p-4 mb-6">
      <h2 className="text-xl font-bold mb-4">
        التعليم الأكاديمي
      </h2>

      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="font-bold text-lg">
          بكالوريوس علوم الحاسب والمعلومات
        </h3>

        <p className="text-slate-400 mt-2">
          جامعة الملك سعود
        </p>

        <p className="text-slate-400 mt-2">
          2021 - 2025
        </p>

        <div className="mt-3 inline-block bg-slate-700 px-3 py-1 rounded">
          4.75 / 5.00
        </div>
      </div>
    </div>
  );
}
