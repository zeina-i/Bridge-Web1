import { Link } from 'react-router'

function Footer() {
  return (
    <footer dir="rtl" className="border-t border-[#353145] bg-[#141321] text-sm text-[#ccc3d3]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <p>&copy; 2026 جسر. جميع الحقوق محفوظة.</p>
        <Link to="/contact" className="rounded-sm font-semibold text-[#d7baff] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7baff]">
          تواصل مع فريق جسر
        </Link>
      </div>
    </footer>
  )
}


export default Footer
