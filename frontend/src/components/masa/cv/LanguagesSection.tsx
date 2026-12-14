import { useState, type FormEvent } from "react";
import type { CvItem } from "../../pages/CVBuilder";

<<<<<<< HEAD:frontend/src/components/cv/LanguagesSection.tsx
interface LanguagesSectionProps {
  items: CvItem[];
  onAdd: (item: Omit<CvItem, "id">) => void;
  onRemove: (id: string) => void;
}
=======
import { getCurrentProfile } from '../../../api/profileApi';
>>>>>>> origin/main:frontend/src/components/masa/cv/LanguagesSection.tsx

export default function LanguagesSection({
  items,
  onAdd,
  onRemove,
}: LanguagesSectionProps) {
  const [languageName, setLanguageName] = useState("");
  const [proficiency, setProficiency] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

<<<<<<< HEAD:frontend/src/components/cv/LanguagesSection.tsx
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = languageName.trim();
    if (!trimmed) {
      setError("يرجى تعبئة اسم اللغة قبل الإضافة.");
      return;
    }

    onAdd({
      title: trimmed,
      subtitle: proficiency.trim() || undefined,
      details: notes.trim() || undefined,
    });

    setLanguageName("");
    setProficiency("");
    setNotes("");
    setError("");
  };
=======
  useEffect(() => {
    getCurrentProfile<{ languages?: string[] }>()
      .then((data) => {
        setLanguages(data.languages || []);
      }).catch(console.error);
  }, []);
>>>>>>> origin/main:frontend/src/components/masa/cv/LanguagesSection.tsx

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">اللغات</h2>
        <span className="text-xs text-slate-400">عدد اللغات: {items.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="اسم اللغة (مثال: العربية، الإنجليزية)"
          value={languageName}
          onChange={(e) => {
            setLanguageName(e.target.value);
            if (error) setError("");
          }}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="المستوى (مثال: ممتاز / B2)"
          value={proficiency}
          onChange={(e) => setProficiency(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="ملاحظة إضافية (اختياري)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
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
            تُحفظ اللغات تلقائياً في السيرة الذاتية والـ API.
          </span>

          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            إضافة لغة
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-700 p-3 text-center text-xs text-slate-400">
          لم تتم إضافة لغات بعد.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((lang) => (
            <li
              key={lang.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/70 px-4 py-3"
            >
              <div>
                <p className="font-semibold text-white">{lang.title}</p>
                {lang.subtitle && (
                  <p className="text-xs text-cyan-300">{lang.subtitle}</p>
                )}
                {lang.details && (
                  <p className="mt-0.5 text-xs text-slate-400">{lang.details}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onRemove(lang.id)}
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
