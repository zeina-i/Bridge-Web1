import { useEffect, useState, type FormEvent } from "react";
import ProfileNav from "../../components/masa/dashboard/ProfileNav";
import type { Worker } from "../../components/yazan/WorkerPortfolio";

import { CURRENT_PROFILE_URL, getCurrentProfile } from '../../api/profileApi';

interface EditableWorker extends Worker {
  id?: string | number;
}

function EditProfile() {
  const [worker, setWorker] = useState<EditableWorker | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [city, setCity] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    getCurrentProfile<EditableWorker>()
      .then((current) => {
        setWorker(current);
        if (current) {
          setName(current.name ?? "");
          setRole(current.role ?? "");
          setCity(current.city ?? "");
          setBio(current.bio ?? "");
        }
      })
      .catch(() => setLoadError(true));
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!worker) return;

    setSaving(true);
    setStatusMessage("");

    const updatedWorker: EditableWorker = {
      ...worker,
      name,
      role,
      city,
      bio,
    };

    try {
      const res = await fetch(CURRENT_PROFILE_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedWorker),
      });

      if (!res.ok) {
        throw new Error("Failed to update profile");
      }

      const saved: EditableWorker = await res.json();
      setWorker(saved);
      localStorage.removeItem('cvText');
      localStorage.removeItem('cvReport');
      setStatusMessage("تم حفظ التعديلات بنجاح.");
    } catch (err: unknown) {
      console.error(err);
      setStatusMessage("تعذر حفظ التعديلات، حاولي مرة أخرى.");
    } finally {
      setSaving(false);
    }
  };

  if (!worker) {
    return (
      <main className="flex flex-1 items-center justify-center text-white">
        {loadError ? 'تعذّر تحميل الملف الشخصي. حدّث الصفحة للمحاولة مرة أخرى.' : 'جاري تحميل الملف الشخصي...'}
      </main>
    );
  }

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 space-y-6 p-4 pb-24 text-white"
      dir="rtl"
    >
      <header>
        <h1 className="text-2xl font-bold">
          تعديل الملف الشخصي
        </h1>

        <p className="text-slate-400">
          حدّث معلوماتك الشخصية والمهنية
        </p>
      </header>

      <ProfileNav />

      <form onSubmit={handleSave}>
        <div className="bg-slate-900 rounded-xl p-4 mb-4">
          <label className="block mb-2">الاسم الكامل</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-lg"
          />
        </div>

        <div className="bg-slate-900 rounded-xl p-4 mb-4">
          <label className="block mb-2">المسمى الوظيفي</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-lg"
          />
        </div>

        <div className="bg-slate-900 rounded-xl p-4 mb-4">
          <label className="block mb-2">المدينة</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-lg"
          />
        </div>

        <div className="bg-slate-900 rounded-xl p-4 mb-6">
          <label className="block mb-2">نبذة شخصية</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-lg"
            rows={4}
          />
        </div>

        {statusMessage && (
          <p className="mb-4 text-sm text-emerald-400">{statusMessage}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
        >
          {saving ? "جاري الحفظ..." : "حفظ التعديلات"}
        </button>
      </form>
    </main>
  );
}

export default EditProfile;
