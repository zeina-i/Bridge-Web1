export default function ProjectsSection() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        المشاريع البارزة
      </h2>

      <div className="bg-slate-800 rounded-lg p-4">
        <h3 className="font-bold">
          منصة جسر للتوظيف
        </h3>

        <p className="text-slate-400 mt-2">
          منصة تربط بين أصحاب المشاريع والباحثين عن العمل.
        </p>

        <div className="flex gap-2 mt-3 flex-wrap">
          <span className="bg-cyan-600 px-2 py-1 rounded">
            React
          </span>

          <span className="bg-cyan-600 px-2 py-1 rounded">
            TypeScript
          </span>

          <span className="bg-cyan-600 px-2 py-1 rounded">
            Tailwind
          </span>
        </div>
      </div>
    </div>
  );
}