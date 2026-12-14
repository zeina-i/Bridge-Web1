import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { JOBS_API_URL, getRecords, type ApiList } from '../../api/api';
import { normalizeJob, type JobListing } from '../../components/shared/listings';
import { useApiData } from '../../hooks/useApiData';

type FilterKey = "all" | "full_time" | "coop" | "remote" | "riyadh";

interface JobItem {
  id: string;
  title: string;
  company: string;
  typeLabel: string;
  typeColor: "purple" | "pink" | "cyan";
  description: string;
  location: string;
  compensation: string;
  compensationIcon: "money" | "cert";
  postedAt: string;
  actionLabel: "تقديم" | "عرض التفاصيل";
  tags: FilterKey[];
}

const filterChips: { key: FilterKey; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "full_time", label: "دوام كامل" },
  { key: "coop", label: "تدريب تعاوني" },
  { key: "remote", label: "عن بُعد" },
  { key: "riyadh", label: "الرياض" },
];

function AdvancedSearch() {
  const data = useApiData<ApiList<JobListing>>(JOBS_API_URL);
  const jobsData: JobItem[] = getRecords(data).map(normalizeJob).map(job => ({
    id: job.id,
    title: job.title ?? '',
    company: job.company ?? '',
    typeLabel: job.arrangement ?? '',
    typeColor: 'purple',
    description: job.note ?? '',
    location: job.location ?? '',
    compensation: job.pay ?? '',
    compensationIcon: 'money',
    postedAt: job.createdAt ? new Date(job.createdAt).toLocaleDateString('ar') : '',
    actionLabel: 'عرض التفاصيل',
    tags: [
      'all',
      ...(/دوام كامل|full.?time/i.test(job.arrangement ?? '') ? ['full_time' as const] : []),
      ...(/تدريب|intern/i.test(job.arrangement ?? '') ? ['coop' as const] : []),
      ...(/عن ب[ُ]?عد|remote/i.test(job.location ?? '') ? ['remote' as const] : []),
      ...(/الرياض|riyadh/i.test(job.location ?? '') ? ['riyadh' as const] : []),
    ],
  }));
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const [searchQuery, setSearchQuery] = useState(query);
  const [appliedQuery, setAppliedQuery] = useState(query);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");


  const filteredJobs = jobsData.filter((job) => {
    const matchesFilter =
      activeFilter === "all" || job.tags.includes(activeFilter);
    const matchesSearch =
      !appliedQuery.trim() ||
      job.title.toLowerCase().includes(appliedQuery.trim().toLowerCase()) ||
      job.company.toLowerCase().includes(appliedQuery.trim().toLowerCase()) ||
      job.description.toLowerCase().includes(appliedQuery.trim().toLowerCase());

    return matchesFilter && matchesSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / 5));
  const page = Math.min(currentPage, totalPages);
  const visibleJobs = filteredJobs.slice((page - 1) * 5, page * 5);

  function getBadgeStyle(color: JobItem["typeColor"]): string {
    if (color === "pink") {
      return "bg-pink-300/15 text-pink-300 border border-pink-300/30";
    }
    if (color === "cyan") {
      return "bg-cyan-400/15 text-cyan-400 border border-cyan-400/30";
    }
    return "bg-purple-300/15 text-purple-300 border border-purple-300/30";
  }

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>): void {
    setSearchQuery(event.target.value);
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setAppliedQuery(searchQuery);
    setCurrentPage(1);
    setFeedbackMessage("");
  }

  return (
    <div
      dir="rtl"
      className="flex flex-1 flex-col bg-[#070717] pb-6 text-white"
    >

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-5 space-y-5">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-2 bg-[#13172D] border border-[#1A1A34] rounded-2xl p-1.5"
        >
          <span className="pr-2.5 text-gray-400">🔍</span>
          <input
            type="text"
            aria-label="ابحث عن وظيفة أو تخصص"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="ابحث عن وظيفة أو تخصص..."
            className="flex-1 bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none px-2 py-1.5"
          />
          {appliedQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setAppliedQuery("");
              }}
              className="text-xs text-gray-400 hover:text-white px-2"
            >
              مسح
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-purple-300 text-[#070717] text-xs sm:text-sm font-bold hover:bg-purple-400 transition shrink-0"
          >
            بحث
          </button>
        </form>

        <section className="flex items-center gap-2 overflow-x-auto pb-1">
          {filterChips.map((chip) => {
            const isActive = activeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => {
                  setActiveFilter(chip.key);
                  setCurrentPage(1);
                  setFeedbackMessage("");
                }}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shrink-0 transition ${
                  isActive
                    ? "bg-purple-300 text-[#070717]"
                    : "bg-[#1A1A34] text-gray-300 hover:text-white"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </section>

        <div className="flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-bold text-white">
            الوظائف المتاحة
          </h1>
          <span className="text-xs text-gray-400">
            {filteredJobs.length} نتائج متطابقة
          </span>
        </div>

        {feedbackMessage && (
          <div className="bg-[#13172D] border border-cyan-400/40 rounded-xl px-4 py-2.5 text-xs text-cyan-400 flex items-center justify-between">
            <span>{feedbackMessage}</span>
            <Link
              to="/browse"
              className="underline font-bold text-purple-300"
            >
              تصفح الوظائف ←
            </Link>
          </div>
        )}

        <section className="space-y-4">
          {data === undefined && <p role="status">جاري تحميل الوظائف...</p>}
          {data === null && <p role="status">تعذّر تحميل الوظائف.</p>}
          {data && !filteredJobs.length && <p role="status">لا توجد نتائج مطابقة.</p>}
          {visibleJobs.map((job) => (
            <article
              key={job.id}
              className="bg-[#13172D] border border-[#1A1A34] rounded-2xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {job.title}
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">{job.company}</p>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 ${getBadgeStyle(
                    job.typeColor
                  )}`}
                >
                  {job.typeLabel}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {job.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300 pt-1">
                <span className="flex items-center gap-1 text-cyan-400">
                  <span>📍</span>
                  <span>{job.location}</span>
                </span>
                <span className="flex items-center gap-1 text-pink-300">
                  <span>{job.compensationIcon === "money" ? "💵" : "🎓"}</span>
                  <span>{job.compensation}</span>
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#1A1A34]">
                <span className="text-[11px] text-gray-400">{job.postedAt}</span>

                <Link
                  to={`/jobs/${encodeURIComponent(job.id)}`}
                  className="px-4 py-1.5 rounded-xl bg-purple-300 text-[#070717] text-xs sm:text-sm font-bold hover:bg-purple-400 transition"
                >
                  {job.actionLabel}
                </Link>
              </div>
            </article>
          ))}
        </section>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setCurrentPage(Math.max(1, page - 1))}
            className="px-4 py-2 rounded-xl bg-[#13172D] border border-[#1A1A34] text-xs text-gray-300 disabled:opacity-40 hover:border-purple-300 transition"
          >
            ‹ السابق
          </button>

          <span className="text-xs text-gray-400">
            صفحة {page} من {totalPages}
          </span>

          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setCurrentPage(Math.min(totalPages, page + 1))}
            className="px-4 py-2 rounded-xl bg-[#13172D] border border-[#1A1A34] text-xs text-gray-300 disabled:opacity-40 hover:border-purple-300 transition"
          >
            التالي ›
          </button>
        </div>
      </main>

    </div>
  );
}

export default AdvancedSearch;
