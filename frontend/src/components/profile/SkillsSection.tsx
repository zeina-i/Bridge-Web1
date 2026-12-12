export default function SkillsSection() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        المهارات
      </h2>

      <div className="flex flex-wrap gap-2">
        <span className="bg-cyan-600 px-3 py-1 rounded-full">
          React
        </span>

        <span className="bg-cyan-600 px-3 py-1 rounded-full">
          TypeScript
        </span>

        <span className="bg-cyan-600 px-3 py-1 rounded-full">
          Tailwind CSS
        </span>

        <span className="bg-cyan-600 px-3 py-1 rounded-full">
          API
        </span>

        <span className="bg-cyan-600 px-3 py-1 rounded-full">
          Git
        </span>
      </div>
    </div>
  );
}