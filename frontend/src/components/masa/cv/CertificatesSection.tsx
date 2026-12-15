import { useState, type FormEvent } from "react";
import type { CvItem } from "../../../pages/masa/CVBuilder";

import CvItemList from "./CvItemList";

interface CertificatesSectionProps {
  items: CvItem[];
  onAdd: (item: Omit<CvItem, "id">) => void;
  onRemove: (id: string) => void;
}

export default function CertificatesSection({
  items,
  onAdd,
  onRemove,
}: CertificatesSectionProps) {
  const [certName, setCertName] = useState("");
  const [issuer, setIssuer] = useState("");
  const [dateOrInfo, setDateOrInfo] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = certName.trim();
    if (!trimmed) {
      setError("يرجى تعبئة اسم الشهادة قبل الإضافة.");
      return;
    }

    onAdd({
      title: trimmed,
      subtitle: issuer.trim() || undefined,
      details: dateOrInfo.trim() || undefined,
    });

    setCertName("");
    setIssuer("");
    setDateOrInfo("");
    setError("");
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">الشهادات</h2>
        <span className="text-xs text-slate-400">عدد الشهادات: {items.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="اسم الشهادة (مثال: React & TypeScript)"
          value={certName}
          onChange={(e) => {
            setCertName(e.target.value);
            if (error) setError("");
          }}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="الجهة المانحة (مثال: Coursera / Google)"
          value={issuer}
          onChange={(e) => setIssuer(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="السنة أو رقم الاعتماد"
          value={dateOrInfo}
          onChange={(e) => setDateOrInfo(e.target.value)}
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
            إضافة شهادة
          </button>
        </div>
      </form>

      <CvItemList items={items} emptyText="لم تتم إضافة شهادات بعد." onRemove={onRemove} />
    </section>
  );
}
