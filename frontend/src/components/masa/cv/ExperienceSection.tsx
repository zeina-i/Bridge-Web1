import { useState, type FormEvent } from "react";
import type { CvItem } from "../../pages/CVBuilder";

<<<<<<< HEAD:frontend/src/components/cv/ExperienceSection.tsx
interface ExperienceSectionProps {
  items: CvItem[];
  onAdd: (item: Omit<CvItem, "id">) => void;
  onRemove: (id: string) => void;
}
=======
import { getCurrentProfile } from '../../../api/profileApi';
>>>>>>> origin/main:frontend/src/components/masa/cv/ExperienceSection.tsx

export default function ExperienceSection({
  items,
  onAdd,
  onRemove,
}: ExperienceSectionProps) {
  const [roleTitle, setRoleTitle] = useState("");
  const [company, setCompany] = useState("");
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");

<<<<<<< HEAD:frontend/src/components/cv/ExperienceSection.tsx
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = roleTitle.trim();
    if (!trimmed) {
      setError("يرجى تعبئة المسمى الوظيفي أو التدريب قبل الإضافة.");
      return;
    }

    onAdd({
      title: trimmed,
      subtitle: company.trim() || undefined,
      details: summary.trim() || undefined,
    });

    setRoleTitle("");
    setCompany("");
    setSummary("");
    setError("");
  };
=======
  useEffect(() => {
    getCurrentProfile<{ experience?: string }>()
      .then((data) => {
        setExperience(data.experience || "");
      }).catch(console.error);
  }, []);
>>>>>>> origin/main:frontend/src/components/masa/cv/ExperienceSection.tsx

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">الخبرات والتدريب</h2>
        <span className="text-xs text-slate-400">عدد العناصر: {items.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="المسمى الوظيفي أو التدريب (مثال: تدريب Frontend)"
          value={roleTitle}
          onChange={(e) => {
            setRoleTitle(e.target.value);
            if (error) setError("");
          }}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="الشركة أو جهة التدريب"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="المدة أو وصف مختصر"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        {error && (
          <div
            role="alert"
            className="sm:col-span-3 rounded-xl border border-rose-500/50 bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-300"
          >
            ⚠️ {error}
          </div>
        )}

        <div className="sm:col-span-3 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            تُحفظ الخبرات والتدريب تلقائياً في السيرة الذاتية والـ API.
          </span>

          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            إضافة خبرة / تدريب
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-700 p-3 text-center text-xs text-slate-400">
          لم تتم إضافة خبرات أو تدريبات بعد.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((exp) => (
            <li
              key={exp.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/70 px-4 py-3"
            >
              <div>
                <p className="font-semibold text-white">{exp.title}</p>
                {exp.subtitle && (
                  <p className="text-xs text-cyan-300">{exp.subtitle}</p>
                )}
                {exp.details && (
                  <p className="mt-0.5 text-xs text-slate-400">{exp.details}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onRemove(exp.id)}
                className="shrink-0 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
              >
                حذف
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
