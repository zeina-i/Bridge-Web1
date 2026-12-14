import { useEffect, useState } from "react";
import StatsCard from "../components/dashboard/StatsCard";
import QuickActions from "../components/dashboard/QuickActions";
import BottomNav from "../components/dashboard/BottomNav";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => setProfile(data[0]))
      .catch((err) => console.error(err));
  }, []);

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-950 text-white pb-24 p-4"
      dir="rtl"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold">لوحة التحكم</h1>

        <p className="text-slate-400 text-sm">
          مرحباً {profile.name}
        </p>
      </header>

      <section className="grid grid-cols-2 gap-3 mb-6">
        <StatsCard
          title="المشاريع النشطة"
          value={String(profile.projectsCount)}
        />

        <StatsCard
          title="السيرة الذاتية"
          value={profile.cvStatus}
        />
      </section>

      <QuickActions />

      <BottomNav activePage="dashboard" />
    </div>
  );
}