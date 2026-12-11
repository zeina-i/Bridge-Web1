

function PostJobHeader() {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-[#1E1E2E]">

      <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#29283A] text-white hover:bg-purple-500 transition">

        <span>رجوع</span>
        <span>→</span>

      </button>

      <div className="flex items-center gap-3">

        <div className="text-right">
          <p className="text-sm text-cyan-400">جسر - منصة الأعمال</p>
          <h1 className="text-lg font-bold">post new job</h1>
        </div>

        <div className="bg-slate-800 text-purple-400 p-3 rounded-xl">
          ✣
        </div>

      </div>

    </header>
  );
}

export default PostJobHeader;
