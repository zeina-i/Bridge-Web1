import BottomNav from "../components/dashboard/BottomNav";

function EditProfile() {
  return (
    <div
      className="min-h-screen bg-slate-950 text-white p-4 pb-24"
      dir="rtl"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold">
          تعديل الملف الشخصي
        </h1>

        <p className="text-slate-400">
          حدّث معلوماتك الشخصية والمهنية
        </p>
      </header>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          الاسم الكامل
        </label>

        <input
          type="text"
          defaultValue="سارة محمود"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          المسمى الوظيفي
        </label>

        <input
          type="text"
          defaultValue="مطورة واجهات أمامية"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          البريد الإلكتروني
        </label>

        <input
          type="email"
          defaultValue="sara.mahmoud@example.com"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          رقم الهاتف
        </label>

        <input
          type="text"
          defaultValue="0591234567"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          المدينة
        </label>

        <input
          type="text"
          defaultValue="رام الله"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          GitHub
        </label>

        <input
          type="text"
          defaultValue="github.com/sara-mahmoud"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">
          LinkedIn
        </label>

        <input
          type="text"
          defaultValue="linkedin.com/in/sara-mahmoud"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-6">
        <label className="block mb-2">
          Portfolio
        </label>

        <input
          type="text"
          defaultValue="sara-portfolio.com"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <BottomNav activePage="editprofile" />
    </div>
  );
}

export default EditProfile;