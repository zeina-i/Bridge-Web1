import Button from './Button'

type NavbarProps = {
  pageName: string
  onProfileClick?: () => void
  onNotificationsClick?: () => void
}

function Navbar({ pageName, onProfileClick, onNotificationsClick }: NavbarProps) {
  return (
    <header dir="rtl" className="w-full bg-[#1a1a2a] border-b border-[#4a4451]">
      <div className="grid h-24 grid-cols-3 items-center px-10">
        <div className="flex items-center gap-4 justify-self-start">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border  bg-[#292839] border-[#4a4451]">
            <img src="/images/bridge-mark.svg" alt="" className="h-8 w-8"/>
          </div>
          <div>
            <p className="font-bold text-[#e3e0f7]">BRIDGE OS | جسر</p>
          </div>

        </div>

        <div>
          <h1 className="justify-self-center text-center text-3xl font-bold text-[#e3e0f7]">
            {pageName}
          </h1>
        </div>

        <div className="col-start-3 flex items-center gap-5 justify-self-end">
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
