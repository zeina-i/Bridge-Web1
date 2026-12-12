export default function LinksSection() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        الروابط المهنية
      </h2>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="GitHub"
          defaultValue="github.com/sara-mahmoud"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="LinkedIn"
          defaultValue="linkedin.com/in/sara-mahmoud"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Portfolio"
          defaultValue="sara-portfolio.com"
          className="w-full bg-slate-800 p-3 rounded-lg"
        />
      </div>
    </div>
  );
}
