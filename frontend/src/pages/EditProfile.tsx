import { useEffect, useState } from "react";
import BottomNav from "../components/dashboard/BottomNav";
import { WORKERS_API_URL } from "../components/api";

function EditProfile() {
  const [worker, setWorker] = useState<any>(null);

  useEffect(() => {
    fetch(WORKERS_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setWorker(data[1]);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!worker) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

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
        <label className="block mb-2">الاسم الكامل</label>
        <input
          type="text"
          defaultValue={worker.name}
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">المسمى الوظيفي</label>
        <input
          type="text"
          defaultValue={worker.role}
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">المدينة</label>
        <input
          type="text"
          defaultValue={worker.city}
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">حالة التوفر</label>
        <input
          type="text"
          defaultValue={worker.availability}
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-4">
        <label className="block mb-2">الخبرة</label>
        <textarea
          defaultValue={worker.experience}
          className="w-full bg-slate-800 p-3 rounded-lg"
          rows={3}
        />
      </div>

      <div className="bg-slate-900 rounded-xl p-4 mb-6">
        <label className="block mb-2">نبذة شخصية</label>
        <textarea
          defaultValue={worker.bio}
          className="w-full bg-slate-800 p-3 rounded-lg"
          rows={4}
        />
      </div>

      <BottomNav activePage="editprofile" />
    </div>
  );
}

export default EditProfile;