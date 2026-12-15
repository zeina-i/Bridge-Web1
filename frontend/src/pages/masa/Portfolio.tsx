import { useEffect, useState } from "react";
import PortfolioStats from "../../components/masa/portfolio/PortfolioStats";
import ProjectCard, { type PortfolioProject } from "../../components/masa/portfolio/ProjectCard";
import ContactCard from "../../components/masa/portfolio/ContactCard";
import ProfileNav from "../../components/masa/dashboard/ProfileNav";

import { getCurrentProfile } from '../../api/profileApi';

interface ProfileResponseItem {
  projects?: PortfolioProject[];
  linkedin?: string;
  github?: string;
}

function Portfolio() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState(false);
  const [links, setLinks] = useState<{ linkedin?: string; github?: string }>({});
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(
    null
  );

  useEffect(() => {
    getCurrentProfile<ProfileResponseItem>()
      .then((data) => {
        setProjects(Array.isArray(data.projects) ? data.projects : []);
        setLinks({ linkedin: data.linkedin, github: data.github });
      })
      .catch(() => {
        setLoadError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 space-y-6 p-4 pb-24 text-white"
      dir="rtl"
    >
      <header>
        <h1 className="mb-2 text-2xl font-bold">معرض الأعمال</h1>

        <p className="text-sm text-[#ccc3d3]">المشاريع والإنجازات المهنية.</p>
      </header>

      <ProfileNav />

      <PortfolioStats projectsCount={loading || loadError ? null : projects.length} />

      <div className="space-y-4">
        {loading ? (
          <p className="text-sm text-slate-400">جاري تحميل المشاريع...</p>
        ) : loadError ? (
          <p role="alert" className="text-sm text-red-300">تعذّر تحميل المشاريع. حدّث الصفحة للمحاولة مرة أخرى.</p>
        ) : projects.length > 0 ? (
          projects.map((project, index) => (
            <ProjectCard
              key={project.id ?? index}
              project={project}
              onPreview={(item) => setSelectedProject(item)}
            />
          ))
        ) : (
          <p className="text-sm text-slate-400">لا توجد مشاريع لعرضها حالياً.</p>
        )}
      </div>

      <ContactCard linkedinUrl={links.linkedin} githubUrl={links.github} />

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs text-cyan-400">معاينة المشروع</span>
                <h2 className="mt-1 text-xl font-bold">{selectedProject.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
              >
                إغلاق
              </button>
            </div>

            {selectedProject.techStack && (
              <p className="mt-3 text-xs font-medium text-cyan-300">
                التقنيات: {selectedProject.techStack}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {selectedProject.description ||
                "معاينة تفصيلية للمشروع المضاف في معرض الأعمال."}
            </p>

            <div className="mt-5 flex justify-end gap-2">
              {selectedProject.previewUrl && (
                <a
                  href={selectedProject.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-cyan-500/50 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
                >
                  زيارة الرابط المباشر
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                تم
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Portfolio;
