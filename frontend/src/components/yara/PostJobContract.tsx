
import { useState } from "react";

function PostJobContract() {

  const [contract, setContract] = useState("لم يتم الاختيار");

  function handleClick(type: string) {
    console.log(type);
    setContract(type);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
  }

  return (
    <section className="mt-5">

      <div className="bg-slate-800 rounded-xl p-5 text-right">

        <div className="flex items-center gap-3 mb-5 border-b border-gray-700 pb-4">

          <div className="bg-[#29283A] text-cyan-300 p-3 rounded-xl text-2xl">
            📋
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              تفاصيل التعاقد
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              حدد نوع العمل وتفاصيل الراتب والموقع
            </p>
          </div>

        </div>

        <h4 className="text-cyan-300 font-semibold mb-3">
          نوع التعاقد
        </h4>

        <div className="grid grid-cols-2 gap-4">

          <div onClick={() => handleClick("دوام كامل")} className="bg-[#29283A] border border-purple-400/40 rounded-xl p-4 hover:border-purple-400 transition cursor-pointer">
            <div className="text-2xl mb-2">💼</div>
            <p className="text-white font-bold">دوام كامل</p>
            <p className="text-gray-400 text-xs mt-1">عمل بدوام كامل</p>
          </div>

          <div onClick={() => handleClick("دوام جزئي")} className="bg-[#29283A] border border-cyan-400/40 rounded-xl p-4 hover:border-cyan-400 transition cursor-pointer">
            <div className="text-2xl mb-2">⏰</div>
            <p className="text-white font-bold">دوام جزئي</p>
            <p className="text-gray-400 text-xs mt-1">ساعات عمل محددة</p>
          </div>

          <div onClick={() => handleClick("تدريب تعاوني")} className="bg-[#29283A] border border-purple-400/40 rounded-xl p-4 hover:border-purple-400 transition cursor-pointer">
            <div className="text-2xl mb-2">🎓</div>
            <p className="text-white font-bold">تدريب تعاوني</p>
            <p className="text-gray-400 text-xs mt-1">فرصة للتعلم والتدريب</p>
          </div>

          <div onClick={() => handleClick("عمل حر / عقود")} className="bg-[#29283A] border border-cyan-400/40 rounded-xl p-4 hover:border-cyan-400 transition cursor-pointer">
            <div className="text-2xl mb-2">📄</div>
            <p className="text-white font-bold">عمل حر / عقود</p>
            <p className="text-gray-400 text-xs mt-1">عمل حسب الاتفاق</p>
          </div>

        </div>

        <p className="text-cyan-300 mt-4">
          نوع التعاقد: {contract}
        </p>

        <div className="mt-5">

          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            مكان العمل والمدينة
          </label>

          <input
            type="text"
            placeholder="مثال: نابلس - رفيديا"
            onChange={handleChange}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

        </div>

        <div className="mt-5">

          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            الراتب أو المكافأة الشهرية
          </label>

          <input
            type="text"
            placeholder="مثال: 4000 - 7000"
            onChange={handleChange}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

        </div>

      </div>

    </section>
  );
}

export default PostJobContract;
