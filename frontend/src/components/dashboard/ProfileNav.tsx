import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/account", label: "لوحة التحكم" },
  { to: "/account/cv", label: "السيرة الذاتية" },
  { to: "/account/edit", label: "تعديل الملف" },
  { to: "/account/portfolio", label: "معرض الأعمال" },
];

export default function ProfileNav() {
  return (
    <nav
      dir="rtl"
      className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-slate-900/90 p-2"
    >
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `rounded-xl px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-cyan-500 font-bold text-slate-950"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}