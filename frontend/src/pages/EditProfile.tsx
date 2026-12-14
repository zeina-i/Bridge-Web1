import { useEffect, useState } from "react";
import ProfileNav from "../components/dashboard/ProfileNav";
import type { Worker } from "../components/WorkerPortfolio";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

function EditProfile() {
  const [worker, setWorker] = useState<Worker | null>(null);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setWorker(data[0]);
      })
      .catch((err) => console.error(err));
  }, []);

  if (!worker) {
    return (
      <main className="flex flex-1 items-center justify-center text-white">
        Loading...
      </main>
    );
  }

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 p-4 pb-24 text-white"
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

      <div className="bg-slate-900 rounded-xl p-4 mb-6">
        <label className="block mb-2">نبذة شخصية</label>
        <textarea
          defaultValue={worker.bio}
          className="w-full bg-slate-800 p-3 rounded-lg"
          rows={4}
        />
      </div>

      <ProfileNav />
    </main>
  );
}

export default EditProfile;