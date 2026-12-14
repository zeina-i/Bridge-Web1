import { useState } from "react";

interface ContactCardProps {
  linkedinUrl?: string;
  githubUrl?: string;
}

export default function ContactCard({
  linkedinUrl = "https://www.linkedin.com",
  githubUrl = "https://github.com/zeina-i/Bridge-Web1",
}: ContactCardProps) {
  const [notice, setNotice] = useState("");

  const handleOpen = (url: string, label: string) => {
    const trimmed = url.trim();
    if (!trimmed) {
      setNotice(`رابط ${label} غير متوفر حالياً.`);
      return;
    }
    setNotice("");
    window.open(trimmed, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-white">
      <h2 className="mb-3 text-xl font-bold">هل أعجبك عملي؟</h2>

      <p className="mb-4 text-sm text-slate-400">
        تواصل معي للاطلاع على المزيد من المشاريع والأعمال.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => handleOpen(linkedinUrl, "LinkedIn")}
          className="cursor-pointer rounded-lg bg-purple-300 px-4 py-2 text-sm font-semibold text-black transition hover:bg-purple-200"
        >
          LinkedIn
        </button>

        <button
          type="button"
          onClick={() => handleOpen(githubUrl, "GitHub")}
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-300"
        >
          GitHub
        </button>
      </div>

      {notice && (
        <p className="mt-3 text-xs text-amber-300">⚠️ {notice}</p>
      )}
    </div>
  );
}