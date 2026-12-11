

function Activity() {
  return (
    <section>

      <h3 className="text-lg font-bold mt-5 mb-4 flex items-center gap-2">
        <span className="text-purple-400">◷</span>
        آخر النشاطات
      </h3>

      <div className="bg-slate-800 p-4 rounded-xl mb-3 flex items-center justify-between">
        <p className="text-gray-300">
          <span className="text-green-400">●</span>
          تم نشر وظيفة جديدة
        </p>

        <button className="bg-purple-500 text-white px-3 py-1 rounded-lg">
          عرض التفاصيل
        </button>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl mb-3 flex items-center justify-between">
        <p className="text-gray-300">
          <span className="text-cyan-400">●</span>
          أحمد تقدم لوظيفة مطور ويب
        </p>

        <button className="bg-purple-500 text-white px-3 py-1 rounded-lg">
          عرض الطلب
        </button>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl mb-3 flex items-center justify-between">
        <p className="text-gray-300">
          <span className="text-green-400">●</span>
          علي تقدم للوظيفة مطور برمجيات
          <span className="text-green-400 text-sm mr-2">✓</span>
          <span className="text-gray-400 text-sm">تمت بنجاح</span>
        </p>

        <button className="bg-purple-500 text-white px-3 py-1 rounded-lg">
          الاتصال
        </button>
      </div>

      <div className="bg-slate-800 p-4 rounded-xl mb-3 flex items-center justify-between">
        <p className="text-gray-300">
          <span className="text-purple-400">●</span>
          تم تحديد موعد مقابلة
        </p>

        <button className="bg-purple-500 text-white px-3 py-1 rounded-lg">
          عرض الموعد
        </button>
      </div>

    </section>
  );
}

export default Activity;
