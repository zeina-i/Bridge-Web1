import { useState, type FormEvent } from "react";
import type { CvItem } from "../../../pages/masa/CVBuilder";

import CvItemList from "./CvItemList";

interface EducationSectionProps {
  items: CvItem[];
  onAdd: (item: Omit<CvItem, "id">) => void;
  onRemove: (id: string) => void;
}

export default function EducationSection({
  items,
  onAdd,
  onRemove,
}: EducationSectionProps) {
  const [degree, setDegree] = useState("");
  const [institution, setInstitution] = useState("");
  const [period, setPeriod] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedDegree = degree.trim();
    if (!trimmedDegree) {
      setError("يرجى تعبئة التخصص أو الدرجة العلمية قبل الإضافة.");
      return;
    }

    onAdd({
      title: trimmedDegree,
      subtitle: institution.trim() || undefined,
      details: period.trim() || undefined,
    });

    setDegree("");
    setInstitution("");
    setPeriod("");
    setError("");
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">التعليم</h2>
        <span className="text-xs text-slate-400">عدد العناصر: {items.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="التخصص / الدرجة (مثال: هندسة برمجيات)"
          value={degree}
          onChange={(e) => {
            setDegree(e.target.value);
            if (error) setError("");
          }}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="الجامعة أو المؤسسة"
          value={institution}
          onChange={(e) => setInstitution(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="الفترة (مثال: 2022 - 2026)"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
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

        <div className="sm:col-span-3 flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            إضافة تعليم
          </button>
        </div>
      </form>

      <CvItemList items={items} emptyText="لم تتم إضافة بيانات تعليم بعد." onRemove={onRemove} />
    </section>
  );
}
