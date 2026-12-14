export interface PortfolioProject {
  id: string;
  title: string;
  techStack?: string;
  description?: string;
  previewUrl?: string;
}

interface ProjectCardProps {
  project: PortfolioProject;
  onPreview: (project: PortfolioProject) => void;
}

export default function ProjectCard({ project, onPreview }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div>
        <h3 className="text-base font-bold text-white">{project.title}</h3>
        {project.techStack && (
          <p className="mt-1 text-xs font-medium text-cyan-300">
            {project.techStack}
          </p>
        )}
        <p className="mt-2 text-sm text-slate-300">
          {project.description || "مشروع ضمن ملف الأعمال في Bridge-Web1."}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800 pt-3">
        <button
          type="button"
          onClick={() => onPreview(project)}
          className="cursor-pointer rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
        >
          معاينة المشروع
        </button>

        {project.previewUrl && (
          <a
            href={project.previewUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-500 hover:text-cyan-300"
          >
            فتح الرابط
          </a>
        )}
      </div>
    </article>
  );
}