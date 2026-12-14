import { useEffect, useState } from "react";
import PortfolioStats from "../components/portfolio/PortfolioStats";
import ProjectCard from "../components/portfolio/ProjectCard";
import ContactCard from "../components/portfolio/ContactCard";
import ProfileNav from "../components/dashboard/ProfileNav";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProjects(data[0]?.projects || []);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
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
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <ProjectCard
              key={index}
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