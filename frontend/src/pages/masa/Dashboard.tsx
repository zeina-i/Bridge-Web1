import { useEffect, useState } from "react";
<<<<<<< HEAD:frontend/src/pages/Dashboard.tsx
import { Link } from "react-router-dom";
import ProfileNav from "../components/dashboard/ProfileNav";
=======
import StatsCard from "../../components/masa/dashboard/StatsCard";
import QuickActions from "../../components/masa/dashboard/QuickActions";
>>>>>>> origin/main:frontend/src/pages/masa/Dashboard.tsx

import { getCurrentProfile } from '../../api/profileApi';

type Profile = {
  name: string;
  projectsCount: number | string;
  cvStatus: string;
};

const CV_STORAGE_KEY = "bridge_web1_cv_data_v1";

interface MockProfileData {
  name?: string;
  role?: string;
  city?: string;
  cvStatus?: string;
  activeProjects?: number;
  projects?: unknown[];
  certificates?: unknown[];
}

interface StoredCvData {
  education?: unknown[];
  experience?: unknown[];
  projects?: unknown[];
  certificates?: unknown[];
  languages?: unknown[];
}

function getLocalCvProgress(): number {
  try {
    const raw = localStorage.getItem(CV_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as StoredCvData;
    const checks = [
      Array.isArray(parsed.education) && parsed.education.length > 0,
      Array.isArray(parsed.experience) && parsed.experience.length > 0,
      Array.isArray(parsed.projects) && parsed.projects.length > 0,
      Array.isArray(parsed.certificates) && parsed.certificates.length > 0,
      Array.isArray(parsed.languages) && parsed.languages.length > 0,
    ];
    const completed = checks.filter(Boolean).length;
    return Math.round((completed / checks.length) * 100);
  } catch {
    return 0;
  }
}

export default function Dashboard() {
<<<<<<< HEAD:frontend/src/pages/Dashboard.tsx
  const [profile, setProfile] = useState<MockProfileData | null>(null);
  const [cvProgress] = useState<number>(() => getLocalCvProgress());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const records = Array.isArray(data)
          ? (data as MockProfileData[])
          : [data as MockProfileData];
        setProfile(records[0] || null);
      })
      .catch(() => {
        if (active) setProfile(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
=======
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    getCurrentProfile<Profile>()
      .then(setProfile)
      .catch((err) => console.error(err));
>>>>>>> origin/main:frontend/src/pages/masa/Dashboard.tsx
  }, []);

  const activeProjectsCount =
    typeof profile?.activeProjects === "number"
      ? profile.activeProjects
      : Array.isArray(profile?.projects)
      ? profile.projects.length
      : 3;

  const cvStatusLabel =
    profile?.cvStatus ||
    (cvProgress === 100
      ? "السيرة الذاتية جاهزة"
      : cvProgress > 0
      ? "قيد التحديث"
      : "بحاجة لتحديث");

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-4xl flex-1 space-y-6 p-4 pb-24 text-white"
    >
      <header className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">لوحة التحكم</h1>
            <p className="mt-1 text-sm text-slate-400">
              {loading
                ? "جاري تحميل بيانات الملف الشخصي..."
                : profile?.name
                ? `مرحباً ${profile.name}${profile.role ? ` — ${profile.role}` : ""}`
                : "إدارة السيرة الذاتية، معرض الأعمال، وملفك الشخصي على منصة جسر"}
            </p>
          </div>

          {profile?.city && (
            <span className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
              {profile.city}
            </span>
          )}
        </div>
      </header>

      <ProfileNav />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">حالة السيرة الذاتية</p>
          <p className="mt-2 text-lg font-bold text-cyan-300">{cvStatusLabel}</p>
          <p className="mt-1 text-xs text-slate-400">نسبة الاكتمال: {cvProgress}%</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">المشاريع النشطة</p>
          <p className="mt-2 text-2xl font-bold text-white">{activeProjectsCount}</p>
          <p className="mt-1 text-xs text-slate-400">ضمن ملفك ومعرض أعمالك</p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">الشهادات المسجلة</p>
          <p className="mt-2 text-2xl font-bold text-purple-300">
            {Array.isArray(profile?.certificates) ? profile.certificates.length : 4}
          </p>
          <p className="mt-1 text-xs text-slate-400">أكاديمية ومهنية</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="mb-4 text-lg font-bold">إجراءات سريعة وصفحاتي</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            to="/account/cv"
            className="rounded-xl border border-slate-700 bg-slate-800/80 p-4 transition hover:border-cyan-500 hover:bg-slate-800"
          >
            <h3 className="font-bold text-cyan-300">إنشاء وتحديث السيرة الذاتية</h3>
            <p className="mt-1 text-xs text-slate-400">
              أضيفي أو احذفي التعليم، الخبرات، المشاريع، الشهادات، واللغات.
            </p>
          </Link>

          <Link
            to="/account/portfolio"
            className="rounded-xl border border-slate-700 bg-slate-800/80 p-4 transition hover:border-cyan-500 hover:bg-slate-800"
          >
            <h3 className="font-bold text-cyan-300">معرض الأعمال</h3>
            <p className="mt-1 text-xs text-slate-400">
              استعرضي مشاريعك، إحصائيات الجودة، وروابط التواصل.
            </p>
          </Link>

          <Link
            to="/account/edit"
            className="rounded-xl border border-slate-700 bg-slate-800/80 p-4 transition hover:border-cyan-500 hover:bg-slate-800"
          >
            <h3 className="font-bold text-cyan-300">تعديل الملف الشخصي</h3>
            <p className="mt-1 text-xs text-slate-400">
              حدّثي الاسم، الدور الوظيفي، المدينة، والنبذة التعريفية.
            </p>
          </Link>

          <Link
            to="/account"
            className="rounded-xl border border-slate-700 bg-slate-800/80 p-4 transition hover:border-cyan-500 hover:bg-slate-800"
          >
            <h3 className="font-bold text-cyan-300">لوحة التحكم</h3>
            <p className="mt-1 text-xs text-slate-400">
              نظرة سريعة على حالة جاهزية ملفك ونشاطك الحالي.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}