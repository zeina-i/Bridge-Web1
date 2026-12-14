import { useEffect, useState, type FormEvent } from "react";
import ProfileNav from "../components/dashboard/ProfileNav";
import type { Worker } from "../components/WorkerPortfolio";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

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
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data: EditableWorker[]) => {
        const current = data?.[0] ?? null;
        setWorker(current);
        if (current) {
          setName(current.name ?? "");
          setRole(current.role ?? "");
          setCity(current.city ?? "");
          setBio(current.bio ?? "");
        }
      })
      .catch((err: unknown) => console.error(err));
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

    const workerId = updatedWorker.id;

    try {
      const targetUrl = workerId
        ? `${PROFILE_API_URL}/${workerId}`
        : PROFILE_API_URL;
      const res = await fetch(targetUrl, {
        method: workerId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedWorker),
      });

      if (!res.ok) {
        throw new Error("Failed to update profile");
      }

      const saved: EditableWorker = await res.json();
      setWorker(saved);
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

      <ProfileNav />
    </main>
  );
}

export default EditProfile;