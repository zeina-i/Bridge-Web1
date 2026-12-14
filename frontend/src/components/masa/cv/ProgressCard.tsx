import { useEffect, useState } from "react";
import type { CvData } from "../../pages/CVBuilder";

import { getCurrentProfile } from '../../../api/profileApi';

interface ProgressCardProps {
  progress?: number;
  completedSections?: number;
  totalSections?: number;
  cvData?: CvData;
}

export default function ProgressCard({
  progress = 0,
  completedSections = 0,
  totalSections = 5,
  cvData,
}: ProgressCardProps) {
  const [status, setStatus] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
<<<<<<< HEAD:frontend/src/components/cv/ProgressCard.tsx
    let active = true;

    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const firstRecord = Array.isArray(data) ? data[0] : data;
        setStatus(firstRecord?.cvStatus || "");
      })
      .catch(() => {
        if (active) setStatus("");
      });

    return () => {
      active = false;
    };
=======
    getCurrentProfile<{ cvStatus?: string }>()
      .then((data) => {
        setStatus(data.cvStatus || "");
      }).catch(console.error);
>>>>>>> origin/main:frontend/src/components/masa/cv/ProgressCard.tsx
  }, []);

  const clampedProgress = Math.max(0, Math.min(100, progress));
  const computedStatus =
    status ||
    (clampedProgress === 100
      ? "السيرة الذاتية مكتملة"
      : clampedProgress > 0
      ? "قيد التحديث"
      : "بحاجة لإضافة بيانات");

  const handlePreviewAndPrint = () => {
    setPreviewOpen((prev) => !prev);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-4 mb-6 border border-slate-800">
      <div className="flex justify-between items-center gap-2 mb-3">
        <h2 className="font-bold text-lg">جاهزية الملف الأكاديمي</h2>

        <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-lg text-sm">
          {computedStatus} ({clampedProgress}%)
        </span>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2.5 mb-3 overflow-hidden">
        <div
          className="bg-purple-400 h-2.5 rounded-full transition-all duration-300"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>

      <p className="text-sm text-slate-400 mb-4">
        حالة السيرة الذاتية الحالية — الأقسام المكتملة: {completedSections} من{" "}
        {totalSections}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handlePreviewAndPrint}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {previewOpen ? "إخفاء المعاينة" : "معاينة وتحميل PDF"}
        </button>

        {previewOpen && (
          <button
            type="button"
            onClick={handlePrintPdf}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            حفظ / طباعة كـ PDF
          </button>
        )}
      </div>

      {previewOpen && cvData && (
        <div className="mt-4 rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3 text-sm">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-bold text-cyan-300">ملخص السيرة الذاتية</h3>
            <span className="text-slate-400">الجاهزية: {clampedProgress}%</span>
          </div>

          <div>
            <p className="font-semibold text-slate-200">
              التعليم ({cvData.education.length})
            </p>
            <ul className="list-disc pr-5 text-slate-300 space-y-1 mt-1">
              {cvData.education.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.subtitle ? ` — ${item.subtitle}` : ""}
                  {item.details ? ` (${item.details})` : ""}
                </li>
              ))}
              {cvData.education.length === 0 && (
                <li className="text-slate-500 list-none">لا توجد عناصر مضافة</li>
              )}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-200">
              الخبرات ({cvData.experience.length})
            </p>
            <ul className="list-disc pr-5 text-slate-300 space-y-1 mt-1">
              {cvData.experience.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.subtitle ? ` — ${item.subtitle}` : ""}
                  {item.details ? ` (${item.details})` : ""}
                </li>
              ))}
              {cvData.experience.length === 0 && (
                <li className="text-slate-500 list-none">لا توجد عناصر مضافة</li>
              )}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-200">
              المشاريع ({cvData.projects.length})
            </p>
            <ul className="list-disc pr-5 text-slate-300 space-y-1 mt-1">
              {cvData.projects.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.subtitle ? ` — ${item.subtitle}` : ""}
                  {item.details ? ` (${item.details})` : ""}
                </li>
              ))}
              {cvData.projects.length === 0 && (
                <li className="text-slate-500 list-none">لا توجد عناصر مضافة</li>
              )}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-200">
              الشهادات ({cvData.certificates.length})
            </p>
            <ul className="list-disc pr-5 text-slate-300 space-y-1 mt-1">
              {cvData.certificates.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.subtitle ? ` — ${item.subtitle}` : ""}
                  {item.details ? ` (${item.details})` : ""}
                </li>
              ))}
              {cvData.certificates.length === 0 && (
                <li className="text-slate-500 list-none">لا توجد عناصر مضافة</li>
              )}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-200">
              اللغات ({cvData.languages.length})
            </p>
            <ul className="list-disc pr-5 text-slate-300 space-y-1 mt-1">
              {cvData.languages.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.subtitle ? ` — ${item.subtitle}` : ""}
                  {item.details ? ` (${item.details})` : ""}
                </li>
              ))}
              {cvData.languages.length === 0 && (
                <li className="text-slate-500 list-none">لا توجد عناصر مضافة</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
