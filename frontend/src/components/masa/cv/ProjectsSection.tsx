import { useEffect, useState } from "react";

import { getCurrentProfile } from '../../../api/profileApi';

type Project = { title: string; category: string };

export default function ProjectsSection() {
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    getCurrentProfile<{ projects?: Project[] }>()
      .then((data) => {
        setProject(data.projects?.[0] ?? null);
      }).catch(console.error);
  }, []);

  if (!project) return null;

  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        المشاريع البارزة
      </h2>

      <div className="bg-slate-800 rounded-lg p-4">
        <h3 className="font-bold">
          {project.title}
        </h3>

        <p className="text-slate-400 mt-2">
          {project.category}
        </p>
      </div>
    </div>
  );
}
