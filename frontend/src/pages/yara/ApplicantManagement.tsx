import { useSearchParams } from 'react-router';
import Button from '../../components/shared/Button';
import PageLayout from '../../components/shared/PageLayout';
import StatCards from "../../components/yara/StatCards";
import ApplicantCard from "../../components/yara/ApplicantCard";
import { formatDate, getStats, matchesSearch } from "../../utils/format";
import type { Applicant, ApplicantFilters, Job, UpdateProps } from '../../types';

interface ApplicantManagementProps extends Partial<UpdateProps> {
  jobs: Job[];
  applicants?: Applicant[];
  filters: ApplicantFilters;
  onFiltersChange: (filters: ApplicantFilters) => void;
  loading: boolean;
  error: string;
}

function ApplicantManagement({ jobs, applicants, onUpdate, filters, onFiltersChange, loading, error }: ApplicantManagementProps) {
  const { jobId, status, applicantId, search } = filters;
  const selectedJob = jobs.find(job => job.id === jobId);
  const jobApplicants = applicants?.filter(applicant => !jobId || applicant.jobId === jobId) ?? [];
  const stats = applicants && getStats(jobs, jobApplicants);
  const filtered = jobApplicants.filter(applicant => {
    const skillText = applicant.skills.join(' ');
    const job = jobs.find(item => item.id === applicant.jobId);
    const jobTitle = job ? job.title : '';
    return (!status || applicant.status === status) && (!applicantId || applicant.id === applicantId) &&
      matchesSearch(applicant.name + ' ' + skillText + ' ' + jobTitle, search);
  });

  function clearFilters() {
    onFiltersChange({ jobId: '', status: '', applicantId: '', search: '' });
  }

  const options = [];
  for (const job of jobs) {
    options[options.length] = <option key={job.id} value={job.id}>{job.title}{job.status === 'closed' ? ' (مغلقة)' : ''}</option>;
  }
  const cards = [];
  for (const applicant of filtered) {
    const applicantJob = jobs.find(job => job.id === applicant.jobId);
    cards[cards.length] = <ApplicantCard key={applicant.id} applicant={applicant}
      job={applicantJob} onUpdate={onUpdate}/>;
  }

  const fieldClass = 'w-full rounded-lg bg-slate-900 px-3 py-2 text-white outline-offset-2 focus-visible:outline-cyan-300';
  const badgeClass = 'rounded-lg bg-slate-700 px-4 py-2';

  return (
    <PageLayout title="إدارة المتقدمين" backTo="/post-job" backText="العودة لنشر وظيفة">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-bold">إدارة المتقدمين</h1>
        <Button to="/dashboard" text="لوحة تحكم الشركة" className="bg-[#292839]! text-[#e3e0f7]!" />
      </div>
      {loading && <p role="status" className="text-gray-300">جاري تحميل البيانات...</p>}
      {error && <p role="alert" className="text-red-300">{error}</p>}
      {selectedJob && <section className="rounded-xl bg-slate-800 p-4">
          <h2 className="text-lg font-bold text-white mt-3">{selectedJob.title}</h2>
          <div className="flex flex-wrap gap-3 mt-4 text-sm">
            <span className={`${badgeClass} text-cyan-300`}>💼 {selectedJob.contractType}</span>
            {selectedJob.experience && <span className={`${badgeClass} text-purple-300`}>الخبرة: {selectedJob.experience}</span>}
            <span className={`${badgeClass} text-gray-300`}>📅 تاريخ النشر: {formatDate(selectedJob.createdAt)}</span>
          </div>
          <p className="mt-3 text-gray-300">{selectedJob.location} · الراتب: {selectedJob.salary}</p>
          <p className="mt-3 text-gray-300 whitespace-pre-wrap">{selectedJob.description}</p>
          <p className="mt-3 text-cyan-300">المهارات: {selectedJob.skills.join('، ')}</p>
      </section>}
      <section aria-label="إحصائيات المتقدمين">
        <StatCards items={[
          { label: 'إجمالي المتقدمين', value: stats?.totalApplicants ?? '—', color: 'text-cyan-300', icon: '👥' },
          { label: 'قيد المراجعة', value: stats?.underReview ?? '—', color: 'text-purple-400', icon: '📋' },
          { label: 'المقبولون مبدئيًا', value: stats?.accepted ?? '—', color: 'text-pink-300', icon: '✔' },
          { label: 'المقابلات المجدولة', value: stats?.interviews ?? '—', color: 'text-[#F5F0E8]', icon: '🕒' }
        ]}/>
        {stats && <p className="text-gray-400 text-xs mt-3">الإحصائيات للوظيفة المحددة قبل البحث وفلترة الحالة. الطلبات المرفوضة: {stats.rejected}</p>}
      </section>
      <fieldset disabled={!applicants || loading} className="grid gap-4 rounded-xl bg-slate-800 p-4 disabled:opacity-60 sm:grid-cols-2" aria-label="البحث والفلترة">
        <div className="sm:col-span-2">
          <label htmlFor="job-filter" className="mb-2 block text-sm text-cyan-300">الوظيفة</label>
          <select id="job-filter" className={fieldClass} value={jobId} onChange={event => onFiltersChange({ ...filters, jobId: event.target.value, applicantId: '' })}>
            <option value="">جميع الوظائف</option>
            {jobId && !selectedJob && <option value={jobId}>الوظيفة المحددة</option>}
            {options}
          </select>
        </div>
        <div>
          <label htmlFor="applicant-search" className="block mb-2 text-cyan-300 text-sm">البحث عن متقدم</label>
          <input id="applicant-search" type="search" value={search} className={fieldClass}
            onChange={event => onFiltersChange({ ...filters, search: event.target.value, applicantId: '' })}
            placeholder="البحث بالاسم أو المهارة أو الوظيفة..."/>
        </div>
        <div>
          <label htmlFor="status-filter" className="block mb-2 text-cyan-300 text-sm">حالة الطلب</label>
          <select id="status-filter" value={status} className={fieldClass} onChange={event => onFiltersChange({ ...filters, status: event.target.value, applicantId: '' })}>
            <option value="">جميع الحالات</option>
            <option value="pending">قيد المراجعة</option>
            <option value="accepted">مقبول مبدئيًا</option>
            <option value="rejected">مرفوض</option>
            <option value="interview">مقابلة مجدولة</option>
          </select>
        </div>
        <div className="sm:col-span-2 flex flex-wrap justify-between items-center gap-3">
          {!loading && !error && applicants && <p role="status" className="text-gray-300">عدد النتائج: {filtered.length}{applicantId ? ' — عرض ملف محدد' : ''}</p>}
          <button type="button" onClick={clearFilters} className="bg-slate-700 hover:bg-slate-600 rounded-lg px-4 py-2">مسح البحث والفلاتر</button>
        </div>
      </fieldset>
      <section aria-label="قائمة المتقدمين">
        {!loading && !error && !filtered.length && <p className="rounded-xl bg-slate-800 p-4 text-gray-300" role="status">
          {applicants ? 'لا يوجد متقدمون مطابقون للبحث أو الفلاتر الحالية.' : 'بيانات طلبات التقديم غير مربوطة بعد.'}
        </p>}
        {cards}
      </section>
    </PageLayout>
  );
}

interface ApplicantsPageProps extends UpdateProps {
  jobs: Job[];
  applicants: Applicant[];
  filters: ApplicantFilters;
  onFiltersChange: (filters: ApplicantFilters) => void;
  loading: boolean;
  error: string;
}

function ApplicantsPage({ jobs, applicants, onUpdate, filters, onFiltersChange, loading, error }: ApplicantsPageProps) {
  const [params, setParams] = useSearchParams();
  const urlJobId = params.get('jobId') || '';
  const activeFilters: ApplicantFilters = urlJobId ? { ...filters, jobId: urlJobId } : filters;

  function updateFilters(nextFilters: ApplicantFilters) {
    onFiltersChange(nextFilters);
    if (urlJobId) {
      setParams({}, { replace: true });
    }
  }

  return (
    <ApplicantManagement
      jobs={jobs}
      applicants={applicants}
      onUpdate={onUpdate}
      filters={activeFilters}
      onFiltersChange={updateFilters}
      loading={loading}
      error={error}
    />
  );
}

export default ApplicantsPage;
