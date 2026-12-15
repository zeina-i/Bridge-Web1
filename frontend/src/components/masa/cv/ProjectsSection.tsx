import { useState, type FormEvent } from "react";
import type { CvItem } from "../../../pages/masa/CVBuilder";

import CvItemList from "./CvItemList";

interface ProjectsSectionProps {
  items: CvItem[];
  onAdd: (item: Omit<CvItem, "id">) => void;
  onRemove: (id: string) => void;
}

export default function ProjectsSection({
  items,
  onAdd,
  onRemove,
}: ProjectsSectionProps) {
  const [projectName, setProjectName] = useState("");
  const [techStack, setTechStack] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = projectName.trim();
    if (!trimmed) {
      setError("يرجى تعبئة اسم المشروع قبل الإضافة.");
      return;
    }

    onAdd({
      title: trimmed,
      subtitle: techStack.trim() || undefined,
      details: description.trim() || undefined,
    });

    setProjectName("");
    setTechStack("");
    setDescription("");
    setError("");
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">المشاريع</h2>
        <span className="text-xs text-slate-400">عدد المشاريع: {items.length}</span>
      </div>

      <form onSubmit={handleSubmit} className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="اسم المشروع (مثال: Bridge-Web1)"
          value={projectName}
          onChange={(e) => {
            setProjectName(e.target.value);
            if (error) setError("");
          }}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="التقنيات (مثال: React, TypeScript, Tailwind)"
          value={techStack}
          onChange={(e) => setTechStack(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
        />

        <input
          type="text"
          placeholder="وصف مختصر للمشروع"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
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

        <div className="sm:col-span-3 flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-cyan-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            إضافة مشروع
          </button>
        </div>
      </form>

      <CvItemList items={items} emptyText="لم تتم إضافة مشاريع بعد." onRemove={onRemove} />
    </section>
  );
}
