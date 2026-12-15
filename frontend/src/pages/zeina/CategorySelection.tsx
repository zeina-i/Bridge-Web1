import { useState } from "react";
import { Link } from 'react-router';
import { categories, type CategoryItem, type FilterTab } from '../../data/categories';
import { JOBS_API_URL, getRecords, type ApiList } from '../../api/api';
import { useApiData } from '../../hooks/useApiData';
import type { JobListing } from '../../components/shared/listings';
import { jobCategory } from '../../utils/jobCategories';

const filterTabs: { key: FilterTab; label: string }[] = [
  { key: "all", label: "الكل" },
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
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 pt-6 sm:px-6">
        <section className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
            استكشف مجالات العمل والتدريب
          </h1>
          <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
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
        <section className="grid gap-4 md:grid-cols-2">
          {filteredCategories.map((item) => {
            const jobCount = jobs.filter(job => jobCategory(job) === item.id).length;
            const empty = data != null && jobCount === 0;
            return (
              <article
              key={item.id}
              className={`flex h-full flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${empty ? 'border-[#222437] bg-[#101326]' : 'border-[#1A1A34] bg-[#13172D]'}`}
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
                  <h2 className="text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                <span
                  className={`rounded-lg px-3 py-1 text-sm font-semibold ${empty ? 'bg-[#242638] text-gray-400' : getBadgeClasses(
                    item.accentColor
                  )}`}
                >
                  {data === undefined ? 'جاري التحميل...' : data === null ? 'العدد غير متاح' : `${jobCount} وظيفة`}
                </span>

                {empty ? <span className="text-sm text-gray-500">لا وظائف حالياً</span> : <Link
                  to={`/browse?category=${encodeURIComponent(item.id)}`}
                  className="flex items-center gap-1.5 rounded-xl border border-[#1A1A34] bg-[#070717] px-4 py-2 text-sm font-medium text-gray-200 transition hover:border-purple-300 hover:text-purple-300"
                >
                  <span>عرض الوظائف</span>
                  <span>←</span>
                </Link>}
              </div>
              </article>
            );
          })}
        </section>
      </main>

    </div>
  );
}

export default CategorySelection;
