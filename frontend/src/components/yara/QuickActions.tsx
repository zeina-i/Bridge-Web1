

function QuickActions() {
  return (
    <section>
<h2 className="text-lg font-bold mt-5 text-right text-white">
    إجراءات واختصارات سريعة
</h2>

      <div className="grid grid-cols-2 gap-4 mt-5">

        <div className="bg-slate-800 p-4 rounded-xl">
          <span className="bg-purple-500 text-white p-2 rounded-lg">
            📁
          </span>

          <h3 className="text-lg font-bold text-purple-400 mt-3">
            ملف الشركة
          </h3>

          <p className="text-gray-300 text-sm mt-2">
            البيانات والمعلومات
          </p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <span className="bg-purple-500 text-white p-2 rounded-lg">
            ⚙️
          </span>

          <h3 className="text-lg font-bold text-purple-400 mt-3">
            إعدادات الحساب
          </h3>

          <p className="text-gray-300 text-sm mt-2">
            الأمان والإشعارات
          </p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <span className="bg-purple-500 text-white p-2 rounded-lg">
            📊
          </span>

          <h3 className="text-lg font-bold text-purple-400 mt-3">
            التقارير
          </h3>

          <p className="text-gray-300 text-sm mt-2">
            معدلات التوظيف
          </p>
        </div>

        <div className="bg-slate-800 p-4 rounded-xl">
          <span className="bg-purple-500 text-white p-2 rounded-lg">
            🎧
          </span>

          <h3 className="text-lg font-bold text-purple-400 mt-3">
            دعم منصة جسر
          </h3>

          <p className="text-gray-300 text-sm mt-2">
            مستشارك المتخصص
          </p>
        </div>

      </div>
    </section>
  );
}

export default QuickActions;
