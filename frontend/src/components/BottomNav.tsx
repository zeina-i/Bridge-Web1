import { Link, useLocation } from 'react-router'
import Icon from './Icon'

const links = [
  { to: '/', label: 'الرئيسية', icon: 'nav-home' },
  { to: '/categories', label: 'الفئات', icon: 'nav-categories' },
  { to: '/browse', label: 'الوظائف', icon: 'nav-jobs' },
  { to: '/search', label: 'البحث', icon: 'nav-search' },
]

function BottomNav() {
  const { pathname } = useLocation()
  let section = /^\/(jobs|workers|post-job|applicants)(\/|$)/.test(pathname) ? '/browse' : pathname
  if (pathname === '/dashboard') section = '/browse'

  return (
    <nav dir="rtl" aria-label="التنقّل الرئيسي" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#353145] bg-[#171625]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_#0d0c1899] backdrop-blur">
      <div className="mx-auto grid h-[4.25rem] max-w-3xl grid-cols-4 items-center gap-1 px-2 sm:gap-3 sm:px-5">
        {links.map(({ to, label, icon }) => (
          <Link key={to} to={to} aria-current={section === to ? (pathname === to ? 'page' : 'location') : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#d7baff] sm:text-sm ${section === to ? 'bg-[#2d233e] text-[#ead6ff]' : 'text-[#b9b1c5] hover:bg-[#252234] hover:text-white'}`}>
            <Icon name={icon} size={21} />
            {label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
