import { useEffect, useState } from "react";
import PortfolioStats from "../../components/masa/portfolio/PortfolioStats";
import ProjectCard from "../../components/masa/portfolio/ProjectCard";
import ContactCard from "../../components/masa/portfolio/ContactCard";
import ProfileNav from "../../components/masa/dashboard/ProfileNav";

import { getCurrentProfile } from '../../api/profileApi';

interface PortfolioProject {
  id?: string | number;
  title: string;
  category: string;
}

interface ProfileResponseItem {
  projects?: PortfolioProject[];
}

function Portfolio() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    getCurrentProfile<ProfileResponseItem>()
      .then((data) => {
        setProjects(Array.isArray(data.projects) ? data.projects : []);
      })
      .catch((error: unknown) => {
        console.error("Error fetching projects:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 p-4 pb-24 text-white"
      dir="rtl"
    >
      <h1 className="text-2xl font-bold mb-2">
        معرض الأعمال
      </h1>

      <p className="mt-2 mb-6 text-sm text-[#ccc3d3]">
        المشاريع والإنجازات المهنية.
      </p>

      <PortfolioStats />

      <div className="space-y-4">
        {loading ? (
          <p className="text-sm text-slate-400">
            جاري تحميل المشاريع...
          </p>
        ) : projects.length > 0 ? (
          projects.map((project, index) => (
            <ProjectCard
              key={project.id ?? index}
              title={project.title}
              category={project.category}
            />
          ))
        ) : (
          <p className="text-sm text-slate-400">
            لا توجد مشاريع لعرضها حالياً.
          </p>
        )}
      </div>

      <ContactCard />

      <ProfileNav />
    </main>
  );
}

export default Portfolio;
