type ProjectCardProps = {
  title: string;
  category: string;
};

export default function ProjectCard({
  title,
  category,
}: ProjectCardProps) {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-bold">
        {title}
      </h2>

      <p className="text-slate-400 mt-2">
        {category}
      </p>

      <button className="mt-4 bg-purple-300 text-black px-4 py-2 rounded-lg">
        معاينة المشروع
      </button>
    </div>
  );
}