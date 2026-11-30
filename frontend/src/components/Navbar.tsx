function Navbar({ pageName }: { pageName?: string }) {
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
          <button type="button" aria-label="الملف الشخصي" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a4451] bg-[#d7baff] transition-shadow hover:shadow-[0_0_12px_rgba(189,147,249,0.35)]">
            <img src="/images/profile-icon.svg" alt="" className="h-6 w-6" />
          </button>

          <button type="button" aria-label="الإشعارات" className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent bg-[#1a1a2a] transition-colors hover:border-[#4a4451] hover:text-[#d7baff]">
            <img src="/images/notification-icon.svg" alt="" className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
