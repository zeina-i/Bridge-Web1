interface BottomNavProps {
  activePage: 'dashboard' | 'portfolio' | 'editprofile' | 'cvbuilder';
}

function BottomNav({ activePage }: BottomNavProps) {
  const navigateTo = (page: string) => {
    window.location.search = `?page=${page}`;
  };

  return (
    <nav className="fixed bottom-0 inset-x-0 z-20 bg-[#171424]/95 backdrop-blur border-t border-white/10">
      <div className="max-w-4xl mx-auto px-6 py-2.5 flex items-center justify-between text-xs">
        <button
          onClick={() => navigateTo('dashboard')}
          className={`flex flex-col items-center gap-1 transition ${
            activePage === 'dashboard' ? 'text-purple-300 font-bold' : 'text-gray-400 hover:text-white'
          }`}
        >
          <span className="text-base">⊞</span>
          <span>الرئيسية</span>
        </button>

        <button
          onClick={() => navigateTo('portfolio')}
          className={`flex flex-col items-center gap-1 transition ${
            activePage === 'portfolio' ? 'text-purple-300 font-bold' : 'text-gray-400 hover:text-white'
          }`}
        >
          <span className="text-base">📁</span>
          <span>المشاريع</span>
        </button>

        <button
          onClick={() => navigateTo('editprofile')}
          className={`flex flex-col items-center gap-1 transition ${
            activePage === 'editprofile' ? 'text-purple-300 font-bold' : 'text-gray-400 hover:text-white'
          }`}
        >
          <span className="text-base">👤</span>
          <span>الملف الشخصي</span>
        </button>

        <button
          onClick={() => navigateTo('cvbuilder')}
          className={`flex flex-col items-center gap-1 transition ${
            activePage === 'cvbuilder' ? 'text-purple-300 font-bold' : 'text-gray-400 hover:text-white'
          }`}
        >
          <span className="text-base">📄</span>
          <span>السيرة</span>
        </button>
      </div>
    </nav>
  );
}

export default BottomNav;