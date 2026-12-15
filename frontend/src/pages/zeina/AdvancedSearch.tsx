import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { JOBS_API_URL, getRecords, type ApiList } from '../../api/api';
import Icon from '../../components/shared/Icon';
import { normalizeJob, type JobListing } from '../../components/shared/listings';
import { useApiData } from '../../hooks/useApiData';

function AdvancedSearch() {
  const data = useApiData<ApiList<JobListing>>(JOBS_API_URL);
  const jobsData = getRecords(data).map(normalizeJob);
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const [searchQuery, setSearchQuery] = useState(query);
  const [appliedQuery, setAppliedQuery] = useState(query);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const searchTerm = appliedQuery.trim().toLowerCase();
  const filteredJobs = jobsData.filter((job) => {
    const matchesSearch =
      !searchTerm ||
      (job.title ?? '').toLowerCase().includes(searchTerm) ||
      (job.company ?? '').toLowerCase().includes(searchTerm) ||
      (job.note ?? '').toLowerCase().includes(searchTerm) ||
      (job.location ?? '').toLowerCase().includes(searchTerm) ||
      (job.arrangement ?? '').toLowerCase().includes(searchTerm);

    return matchesSearch;
  });
  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / 5));
  const page = Math.min(currentPage, totalPages);
  const visibleJobs = filteredJobs.slice((page - 1) * 5, page * 5);

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>): void {
    setSearchQuery(event.target.value);
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setAppliedQuery(searchQuery);
    setCurrentPage(1);
  }

  return (
    <div
      dir="rtl"
      className="flex flex-1 flex-col bg-[#070717] pb-6 text-white"
    >

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-5 px-4 pt-5 sm:px-6">
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center gap-2 bg-[#13172D] border border-[#1A1A34] rounded-2xl p-1.5"
        >
          <Icon name="nav-search" size={20} className="mr-2" />
          <input
            type="text"
            aria-label="ابحث عن وظيفة أو تخصص"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="ابحث عن وظيفة أو تخصص..."
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none px-2 py-1.5"
          />
          {appliedQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setAppliedQuery("");
                setCurrentPage(1);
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

        <div className="flex items-center justify-between">
          <h1 className="text-base sm:text-lg font-bold text-white">
            الوظائف المتاحة
          </h1>
          {data && <span className="text-xs text-gray-400">{filteredJobs.length} نتائج متطابقة</span>}
        </div>

        <section className="space-y-4">
          {data === undefined && <p role="status">جاري تحميل الوظائف...</p>}
          {data === null && <p role="status">تعذّر تحميل الوظائف.</p>}
          {data && !filteredJobs.length && <p role="status">لا توجد نتائج مطابقة.</p>}
          {visibleJobs.map(job => (
            <article key={job.id} className="space-y-3 rounded-2xl border border-[#1A1A34] bg-[#13172D] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold leading-snug sm:text-lg">{job.title}</h2>
                  {job.company && <p className="mt-0.5 text-xs text-gray-400">{job.company}</p>}
                </div>
                {job.arrangement && <span className="shrink-0 rounded-lg border border-purple-300/30 bg-purple-300/15 px-2.5 py-1 text-[11px] font-semibold text-purple-300">{job.arrangement}</span>}
              </div>
              {job.note && <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">{job.note}</p>}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                {job.location && <span className="inline-flex items-center gap-1 text-cyan-400"><Icon name="location" size={16} />{job.location}</span>}
                {job.pay && <span className="inline-flex items-center gap-1 text-pink-300"><Icon name="payment" size={16} />{job.pay}</span>}
              </div>
              <div className="flex items-center justify-between border-t border-[#1A1A34] pt-2">
                <span className="text-[11px] text-gray-400">{job.createdAt ? new Date(job.createdAt).toLocaleDateString('ar') : ''}</span>
                <Link to={`/jobs/${encodeURIComponent(job.id)}`} className="rounded-xl bg-purple-300 px-4 py-1.5 text-xs font-bold text-[#070717] transition hover:bg-purple-400 sm:text-sm">عرض التفاصيل</Link>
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
