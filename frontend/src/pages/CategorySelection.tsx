import { useState } from "react";

type FilterTab = "all" | "tech" | "vocational" | "business";

interface CategoryItem {
  id: string;
  title: string;
  description: string;
  opportunities: string;
  group: FilterTab;
  accentColor: "purple" | "pink" | "cyan";
  icon: string;
}

const categories: CategoryItem[] = [
  {
    id: "it",
    title: "تقنية المعلومات والبرمجة",
    description:
      "تطوير البرمجيات، الذكاء الاصطناعي، الأمن السيبراني والحوسبة السحابية.",
    opportunities: "+140 فرصة متاحة",
    group: "tech",
    accentColor: "purple",
    icon: ">_",
  },
  {
    id: "crafts",
    title: "الحرف والمهن الفنية",
    description:
      "النجارة الدقيقة، التركيبات الكهربائية، اللحام الصناعي والأنظمة الميكانيكية.",
    opportunities: "+90 فرصة متاحة",
    group: "vocational",
    accentColor: "pink",
    icon: "🛠️",
  },
  {
    id: "business",
    title: "إدارة الأعمال والتسويق",
    description:
      "إدارة المنتجات، التسويق الرقمي، المحاسبة، وتطوير المشاريع الناشئة.",
    opportunities: "+65 فرصة متاحة",
    group: "business",
    accentColor: "cyan",
    icon: "📈",
  },
  {
    id: "health",
    title: "الرعاية الصحية والطب",
    description:
      "التمريض، الصيدلة السريرية، تقنيات المختبرات والمساعدات الطبية المعتمدة.",
    opportunities: "+45 فرصة متاحة",
    group: "tech",
    accentColor: "purple",
    icon: "➕",
  },
  {
    id: "design",
    title: "التصميم والفنون الإبداعية",
    description:
      "تصميم واجهات المستخدم UI/UX، الهوية البصرية، والإنتاج المرئي الرقمي.",
    opportunities: "+60 فرصة متاحة",
    group: "business",
    accentColor: "pink",
    icon: "🎨",
  },
  {
    id: "logistics",
    title: "الخدمات اللوجستية والنقل",
    description:
      "سلاسل الإمداد، إدارة المستودعات، الشحن وعمليات التوزيع الذكية.",
    opportunities: "+35 فرصة متاحة",
    group: "vocational",
    accentColor: "cyan",
    icon: "🚚",
  },
];

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "الكل (435)" },
  { key: "tech", label: "تقنية" },
  { key: "vocational", label: "مهنية وحرفية" },
  { key: "business", label: "أعمال" },
];

function CategorySelection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const filteredCategories =
    activeTab === "all"
      ? categories
      : categories.filter((item) => item.group === activeTab);

  function getBadgeClasses(color: CategoryItem["accentColor"]): string {
    if (color === "pink") {
      return "bg-pink-300/15 text-pink-300 border border-pink-300/30";
    }
    if (color === "cyan") {
      return "bg-cyan-400/15 text-cyan-400 border border-cyan-400/30";
    }
    return "bg-purple-300/15 text-purple-300 border border-purple-300/30";
  }

  function getIconBoxClasses(color: CategoryItem["accentColor"]): string {
    if (color === "pink") {
      return "bg-[#2A223D] text-pink-300";
    }
    if (color === "cyan") {
      return "bg-[#1A2A3A] text-cyan-400";
    }
    return "bg-[#262140] text-purple-300";
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#070717] text-white flex flex-col pb-20"
    >
      {/* الهيدر العلوي */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#13172D] border-b border-[#1A1A34]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#1A1A34] border border-purple-300/30 flex items-center justify-center text-purple-300 font-bold text-sm">
            ج
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base text-white">جسر</span>
              <span className="text-xs text-purple-300">Bridge</span>
            </div>
            <p className="text-[11px] text-gray-400">مجالات الوظائف</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="الإشعارات"
            className="w-9 h-9 rounded-full bg-[#1A1A34] flex items-center justify-center text-gray-300 hover:text-white transition"
          >
            🔔
          </button>
          <a
            href="?page=login"
            aria-label="حسابي"
            className="w-9 h-9 rounded-full bg-purple-300 text-[#070717] font-bold flex items-center justify-center text-sm"
          >
            👤
          </a>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-6 space-y-5">
        <section className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            استكشف مجالات العمل والتدريب
          </h1>
          <p className="text-sm text-gray-300 leading-relaxed">
            اختر التخصص المناسب وتصفح أحدث الوظائف والبرامج التدريبية المعتمدة.
          </p>
        </section>

        {/* أزرار الفلترة */}
        <section className="flex items-center gap-2 overflow-x-auto pb-1">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setSelectedCategory("");
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold shrink-0 transition ${
                  isActive
                    ? "bg-purple-300 text-[#070717]"
                    : "bg-[#1A1A34] text-gray-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </section>

        {selectedCategory && (
          <div className="bg-[#13172D] border border-cyan-400/40 rounded-xl px-4 py-2.5 text-xs text-cyan-400 flex items-center justify-between">
            <span>تم اختيار مجال: {selectedCategory}</span>
            <a
              href="?page=browse"
              className="underline font-bold text-purple-300"
            >
              الانتقال للوظائف ←
            </a>
          </div>
        )}

        {/* كروت المجالات */}
        <section className="space-y-4">
          {filteredCategories.map((item) => (
            <article
              key={item.id}
              className="bg-[#13172D] border border-[#1A1A34] rounded-2xl p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${getIconBoxClasses(
                    item.accentColor
                  )}`}
                >
                  {item.icon}
                </div>

                <div className="space-y-1 flex-1">
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${getBadgeClasses(
                    item.accentColor
                  )}`}
                >
                  {item.opportunities}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedCategory(item.title)}
                  className="px-4 py-2 rounded-xl bg-[#070717] border border-[#1A1A34] text-xs sm:text-sm font-medium text-gray-200 hover:border-purple-300 hover:text-purple-300 transition flex items-center gap-1.5"
                >
                  <span>عرض الوظائف</span>
                  <span>←</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* شريط التنقل السفلي */}
      <nav className="fixed bottom-0 inset-x-0 bg-[#13172D] border-t border-[#1A1A34] px-4 py-2">
        <div className="max-w-2xl mx-auto grid grid-cols-4 text-center text-xs">
          <a
            href="?page=landing"
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-white py-1"
          >
            <span>🏠</span>
            <span>الرئيسية</span>
          </a>
          <a
            href="?page=categories"
            className="flex flex-col items-center gap-1 text-purple-300 font-bold py-1"
          >
            <span>❖</span>
            <span>الفئات</span>
          </a>
          <a
            href="?page=browse"
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-white py-1"
          >
            <span>🔍</span>
            <span>البحث</span>
          </a>
          <a
            href="?page=login"
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-white py-1"
          >
            <span>👤</span>
            <span>حسابي</span>
          </a>
        </div>
      </nav>
    </div>
  );
}

export default CategorySelection;