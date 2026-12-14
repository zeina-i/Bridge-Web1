import { useEffect, useState } from "react";

const CV_STORAGE_KEY = "bridge_web1_cv_data_v1";

interface PortfolioStatsProps {
  projectsCount: number;
}

interface StoredCvData {
  experience?: unknown[];
  certificates?: unknown[];
  languages?: unknown[];
}

export default function PortfolioStats({ projectsCount }: PortfolioStatsProps) {
  const [cvCounts, setCvCounts] = useState({
    experience: 0,
    certificates: 0,
    languages: 0,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CV_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as StoredCvData;
      setCvCounts({
        experience: Array.isArray(parsed.experience) ? parsed.experience.length : 0,
        certificates: Array.isArray(parsed.certificates)
          ? parsed.certificates.length
          : 0,
        languages: Array.isArray(parsed.languages) ? parsed.languages.length : 0,
      });
    } catch {
      // تجاهل أي بيانات غير صالحة في التخزين المحلي
    }
  }, []);

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-400">المشاريع</p>
        <p className="mt-1 text-2xl font-bold text-cyan-400">{projectsCount}</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-400">الخبرات</p>
        <p className="mt-1 text-2xl font-bold text-white">
          {cvCounts.experience}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-400">الشهادات</p>
        <p className="mt-1 text-2xl font-bold text-white">
          {cvCounts.certificates}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-400">اللغات</p>
        <p className="mt-1 text-2xl font-bold text-white">
          {cvCounts.languages}
        </p>
      </div>
    </section>
  );
}