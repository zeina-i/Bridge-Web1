function PostJobBasicInfo() {

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
  }

  function handleFocus() {
    console.log("تم الدخول إلى حقل الوظيفة");
  }

  function handleBlur() {
    console.log("تم الخروج من حقل الوظيفة");
  }

  return (
    <section className="mt-3">

      <div className="bg-slate-800 rounded-xl p-5 text-right">

        <div className="bg-[#29283A] border-r-4 border-cyan-400 rounded-lg p-4 mb-5">

          <h3 className="text-lg font-bold text-white">
            ✦ المعلومات الأساسية
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            أدخل المعلومات الرئيسية للوظيفة أو التدريب
          </p>

        </div>

        <div className="mb-5">

          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            التصنيف والمجال الأكاديمي
          </label>

          <input
            type="text"
            placeholder="مثال: تكنولوجيا المعلومات"
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

        </div>

        <div>

          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            مسمى الوظيفة أو التدريب
          </label>

          <input
            type="text"
            placeholder="مثال: Frontend Developer"
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

        </div>

      </div>

    </section>
  );
}

export default PostJobBasicInfo;