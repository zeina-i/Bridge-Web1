import { Link, useLocation } from "react-router-dom";

interface NavItem {
  to: string;
  label: string;
}

const navItems: NavItem[] = [
  { to: "/account", label: "لوحة التحكم" },
  { to: "/account/cv", label: "السيرة الذاتية" },
  { to: "/account/edit", label: "تعديل الملف" },
  { to: "/account/portfolio", label: "معرض الأعمال" },
];

export default function ProfileNav() {
  const { pathname } = useLocation();

  return (
    <nav
      dir="rtl"
      aria-label="تنقل الملف الشخصي"
      className="mx-auto my-4 flex max-w-2xl flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-700/60 bg-slate-900/90 p-2 shadow-lg backdrop-blur"
    >
      {navItems.map((item) => {
        const isActive = pathname === item.to;

        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={isActive ? 'page' : undefined}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-teal-500 text-slate-950 shadow-sm"
                : "text-slate-200 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
