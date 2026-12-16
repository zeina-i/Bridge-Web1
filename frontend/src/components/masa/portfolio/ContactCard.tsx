interface ContactCardProps {
  linkedinUrl?: string;
  githubUrl?: string;
}

export default function ContactCard({ linkedinUrl, githubUrl }: ContactCardProps) {
  const linkedin = linkedinUrl?.trim();
  const github = githubUrl?.trim();
  const hasLinkedin = linkedin && /^https?:\/\//i.test(linkedin);
  const hasGithub = github && /^https?:\/\//i.test(github);
  if (!hasLinkedin && !hasGithub) return null;

  return (
    <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-white">
      <h2 className="mb-3 text-xl font-bold">هل أعجبك عملي؟</h2>

      <p className="mb-4 text-sm text-slate-400">
        تواصل معي للاطلاع على المزيد من المشاريع والأعمال.
      </p>

      <div className="flex flex-wrap gap-3">
        {hasLinkedin && <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          className="cursor-pointer rounded-lg bg-purple-300 px-4 py-2 text-sm font-semibold text-black transition hover:bg-purple-200"
        >
          LinkedIn
        </a>}

        {hasGithub && <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="cursor-pointer rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-500 hover:text-cyan-300"
        >
          GitHub
        </a>}
      </div>
    </div>
  );
}
