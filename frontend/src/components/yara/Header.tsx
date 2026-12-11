

function Header() {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-[#1E1E2E]">

      <div className="flex gap-6">
        <button className="text-purple-400 text-2xl hover:text-white">♙</button>
        <button className="text-2xl text-gray-400 hover:text-white">♧</button>
      </div>

      <div className="flex items-center gap-3">

        <div className="text-right">
          <p className="text-sm text-cyan-400">جسر - منصة الأعمال</p>
          <h1 className="text-lg font-bold">Employer Dashboard</h1>
        </div>

        <div className="bg-slate-800 text-purple-400 p-3 rounded-xl">
          ✣
        </div>

      </div>
    </header>
  );
}

export default Header;











