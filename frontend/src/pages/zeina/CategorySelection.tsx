import { useState } from "react";
import { Link } from 'react-router';
import { categories, type CategoryItem, type FilterTab } from '../../data/categories';
import { JOBS_API_URL, getRecords, type ApiList } from '../../api/api';
import { useApiData } from '../../hooks/useApiData';
import type { JobListing } from '../../components/shared/listings';
import { jobCategory } from '../../utils/jobCategories';

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "الكل (435)" },
  { key: "tech", label: "تقنية" },
  { key: "vocational", label: "مهنية وحرفية" },
  { key: "business", label: "أعمال" },
];

function CategorySelection() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const data = useApiData<ApiList<JobListing>>(JOBS_API_URL);
  const jobs = getRecords(data);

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
      className="flex flex-1 flex-col bg-[#070717] pb-6 text-white"
    >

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
                  {data === undefined ? 'جاري التحميل...' : data === null ? 'العدد غير متاح' : `${jobs.filter(job => jobCategory(job) === item.id).length} وظيفة`}
                </span>

                <Link
                  to={`/browse?category=${encodeURIComponent(item.id)}`}
                  className="px-4 py-2 rounded-xl bg-[#070717] border border-[#1A1A34] text-xs sm:text-sm font-medium text-gray-200 hover:border-purple-300 hover:text-purple-300 transition flex items-center gap-1.5"
                >
                  <span>عرض الوظائف</span>
                  <span>←</span>
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>

    </div>
  );
}

export default CategorySelection;
