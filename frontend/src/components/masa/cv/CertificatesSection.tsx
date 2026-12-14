import { useState, type FormEvent } from "react";
import type { CvItem } from "../../pages/CVBuilder";

<<<<<<< HEAD:frontend/src/components/cv/CertificatesSection.tsx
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
=======
import { getCurrentProfile } from '../../../api/profileApi';

type Certificate = { name: string };

export default function CertificatesSection() {
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    getCurrentProfile<{ certificates?: Certificate[] }>()
      .then((data) => {
        setCertificate(data.certificates?.[0] ?? null);
      }).catch(console.error);
  }, []);
>>>>>>> origin/main:frontend/src/components/masa/cv/CertificatesSection.tsx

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

        <div className="sm:col-span-3 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            تُحفظ الشهادات تلقائياً في السيرة الذاتية والـ API.
          </span>

          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            إضافة شهادة
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-700 p-3 text-center text-xs text-slate-400">
          لم تتم إضافة شهادات بعد.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((cert) => (
            <li
              key={cert.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/70 px-4 py-3"
            >
              <div>
                <p className="font-semibold text-white">{cert.title}</p>
                {cert.subtitle && (
                  <p className="text-xs text-cyan-300">{cert.subtitle}</p>
                )}
                {cert.details && (
                  <p className="mt-0.5 text-xs text-slate-400">{cert.details}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onRemove(cert.id)}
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
