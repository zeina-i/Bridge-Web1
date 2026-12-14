import { Link, NavLink, useNavigate } from 'react-router'
import Icon from './Icon'

function Navbar({ pageName }: { pageName?: string }) {
  const navigate = useNavigate()
  const user = sessionStorage.getItem('bridgeUser') || localStorage.getItem('bridgeUser')
  const role = sessionStorage.getItem('bridgeRole') || localStorage.getItem('bridgeRole')
  const accountPath = user ? (role === 'employer' ? '/dashboard' : '/account') : '/login'
  function logout() {
    for (const storage of [sessionStorage, localStorage]) {
      for (const key of ['bridgeUser', 'bridgeRole', 'cvText', 'cvReport', 'planId']) storage.removeItem(key)
    }
    navigate('/login', { replace: true })
  }
  return (
    <header dir="rtl" className="sticky top-0 z-30 border-b border-[#353145] bg-[#141321]/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-6">
        <span className="truncate text-sm text-[#ccc3d3]">{pageName}</span>
        <Link to="/" aria-label="جسر، الرئيسية" className="flex items-center gap-2 rounded-lg text-lg font-bold text-[#f2ecff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7baff]">
          <Icon name="bridge-mark" size={30} />
          جسر
        </Link>
        <div className="flex items-center justify-self-end gap-2">
        <NavLink to={accountPath} className="flex min-h-11 items-center gap-1.5 rounded-xl border border-[#4a3b5e] bg-[#252034] px-2.5 text-sm font-semibold text-[#e6d3ff] hover:bg-[#382b4a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d7baff] aria-[current=page]:border-[#bd93f9] sm:px-3">
          <Icon name="nav-account" size={18} />
          حسابي
        </NavLink>
        {user && <button type="button" onClick={logout} className="min-h-11 cursor-pointer rounded-lg px-2 text-xs text-[#ccc3d3] hover:bg-[#292839] focus-visible:outline-2 focus-visible:outline-[#d7baff]">خروج</button>}
        </div>
      </div>
    </header>
  )
}

export default Navbar
