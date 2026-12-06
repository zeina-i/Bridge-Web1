import Button from './Button'

type NavbarProps = {
  pageName?: string
  onProfileClick?: () => void
  onNotificationsClick?: () => void
}

function Navbar({ pageName, onProfileClick, onNotificationsClick }: NavbarProps) {
  return (
    <header dir="rtl" className="sticky top-0 z-30 w-full border-b border-[#4a4451]/50 bg-[#121221]/90 text-[#e3e0f7] backdrop-blur-xl">
      <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-3 sm:h-16 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4a4451] bg-[#1e1e2e] shadow-[0_0_12px_rgba(189,147,249,0.16)]">
            <img src="/images/bridge-mark.svg" alt="" className="h-8 w-8" />
          </div>
          <div className="flex flex-col leading-tight">
            <p className="m-0 text-sm font-bold text-[#e3e0f7]">جسر</p>
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#75d4e8]">BRIDGE OS</span>
          </div>
        </div>

        {pageName && <h1 className="hidden text-center text-lg font-bold text-[#e3e0f7] md:block">{pageName}</h1>}

        <div className="flex items-center gap-2">
          <Button variant="icon" onClick={onProfileClick} aria-label="الملف الشخصي" className="bg-[#d7baff]">
            <img src="/images/profile-icon.svg" alt="" className="h-6 w-6" />
          </Button>
          <Button variant="icon" onClick={onNotificationsClick} aria-label="الإشعارات" className="border-[#4a4451]">
            <img src="/images/notification-icon.svg" alt="" className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
