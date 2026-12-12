import { Link } from 'react-router'

function Footer() {
  return (
    <footer dir="rtl" className="border-t border-[#4a4451] bg-[#121221] text-[#ccc3d3]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:justify-between">
        <div>
          <h2 className="font-bold text-[#e3e0f7]">جسر | Bridge</h2>
          <p className="mt-3 text-sm leading-6">
            منصة تربط الباحثين عن عمل بأصحاب الفرص المهنية.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-[#e3e0f7]">تواصل معنا</h2>
          <p className="mt-3 text-sm leading-6">
            هل تحتاج إلى مساعدة؟{' '}
            <Link to="/contact" className="font-semibold text-[#d7baff] underline underline-offset-4 hover:text-[#e3e0f7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7baff]">
              تواصل مع فريق جسر
            </Link>.
          </p>
        </div>
      </div>

      <div className="border-t border-b border-[#4a4451] p-4 text-center text-sm">
        &copy; 2026 جسر. جميع الحقوق محفوظة.
      </div>
    </footer>
  )
}


export default Footer
