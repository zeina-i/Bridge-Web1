import { NavLink } from "react-router-dom";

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
  return (
    <nav
      className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-2"
      aria-label="تنقل الملف الشخصي"
    >
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/account"}
          className={({ isActive }) =>
            `rounded-xl px-4 py-2 text-sm font-medium transition duration-200 ${
              isActive
                ? "bg-purple-600 text-white shadow-sm"
                : "bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:text-white"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}