import { Link } from 'react-router-dom';

interface HeaderProps {
  title?: string;
  back?: boolean;
  activePage?: string;
}

function Header({ title = 'Employer Dashboard', back = false, activePage = '' }: HeaderProps) {
  const isDashboard = activePage === 'dashboard';
  const isPostJob = activePage === 'post-job';
  const isApplicants = activePage === 'applicants';

  return (
    <header className="flex flex-wrap justify-between items-center gap-4 px-4 sm:px-6 py-4 bg-[#1E1E2E]">
      {back ? (
        <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#29283A] hover:bg-purple-500">
          رجوع <span aria-hidden="true">←</span>
        </Link>
      ) : (
        <div className="flex gap-6">
          <button type="button" onClick={() => document.getElementById('company')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} aria-label="معلومات الشركة" title="معلومات الشركة" className="cursor-pointer text-purple-400 text-2xl hover:text-white">🏢</button>
          <button type="button" onClick={() => document.getElementById('activities')?.scrollIntoView({ behavior: 'smooth', block: 'center' })} aria-label="آخر النشاطات" title="آخر النشاطات" className="cursor-pointer text-2xl text-gray-400 hover:text-white">🔔</button>
        </div>
      )}

      <nav className="flex items-center gap-3 text-sm">
        <Link to="/dashboard" className={isDashboard ? 'text-purple-400 font-bold' : 'text-gray-300 hover:text-white'}>لوحة التحكم</Link>
        <Link to="/post-job" className={isPostJob ? 'text-purple-400 font-bold' : 'text-gray-300 hover:text-white'}>نشر وظيفة</Link>
        <Link to="/applicants" className={isApplicants ? 'text-purple-400 font-bold' : 'text-gray-300 hover:text-white'}>المتقدمين</Link>
      </nav>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm text-cyan-400">جسر - بوابة التوظيف</p>
          <h1 className="text-lg font-bold" lang="en" dir="ltr">{title}</h1>
        </div>
        <div className="bg-slate-800 text-purple-400 p-3 rounded-xl">💼</div>
      </div>
    </header>
  );
}

export default Header;
