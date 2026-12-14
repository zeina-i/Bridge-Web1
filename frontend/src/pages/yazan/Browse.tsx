import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../../components/shared/Button'
import Icon from '../../components/shared/Icon'
import JobListingCard from '../../components/yazan/JobListingCard'
import ListingCard from '../../components/yazan/ListingCard'
import PageLayout from '../../components/shared/PageLayout'
import PostListing from '../../components/yazan/PostListing'
import { getDataFromServer, getRecords, JOBS_API_URL, WORKERS_API_URL, type ApiList } from '../../api/api'
import { normalizeJob, type JobListing, type Listing, type ListingTab } from '../../components/shared/listings'
import { jobCategory } from '../../utils/jobCategories'
import { categories } from '../../data/categories'

const tabs = [
  { value: 'jobs', label: 'الوظائف المتاحة', icon: 'briefcase' },
  { value: 'workers', label: 'الحرفيون والمهنيون', icon: 'worker' },
] as const

function Browse() {
  const [params, setParams] = useSearchParams()
  const activeTab = params.get('tab') === 'workers' ? 'workers' : 'jobs'
  const isJob = activeTab === 'jobs'
  const [listings, setListings] = useState<Partial<Record<ListingTab, JobListing[]>>>({})
  const [showWorkerForm, setShowWorkerForm] = useState(false)
  const [loadError, setLoadError] = useState<ListingTab | null>(null)
  const items = listings[activeTab]
  const category = categories.find(item => item.id === params.get('category'))
  const visibleItems = isJob && category ? items?.filter(item => jobCategory(item) === category.id) : items

  function addWorker(listing: Listing) {
    setListings(previous => ({ ...previous, workers: [listing, ...(previous.workers ?? []).filter(item => item.id !== listing.id)] }))
    setShowWorkerForm(false)
  }

  function changeTab(tab: ListingTab) {
    setShowWorkerForm(false)
    setParams(tab === 'workers' ? { tab: 'workers' } : {})
  }

  useEffect(() => {
    let request: AbortController | undefined

    async function loadListings() {
      request?.abort()
      const controller = new AbortController()
      request = controller
      const data = await getDataFromServer<ApiList<JobListing>>(isJob ? JOBS_API_URL : WORKERS_API_URL, controller.signal).catch(() => null)
      if (controller.signal.aborted) return
      setLoadError(data ? null : activeTab)
      if (data) setListings(previous => ({ ...previous, [activeTab]: getRecords(data) }))
    }

    void loadListings()
    window.addEventListener('focus', loadListings)
    return () => {
      request?.abort()
      window.removeEventListener('focus', loadListings)
    }
  }, [activeTab, isJob])

  return (
    <PageLayout title="تصفح الوظائف">
      <h1 className="text-xl font-bold">تصفح الوظائف</h1>
      <div className="flex gap-2 rounded-lg bg-[#1e1e2e] p-1" role="group" aria-label="نوع التصفح">
        {tabs.map(tab => (
          <Button key={tab.value} text={tab.label} icon={tab.icon} aria-pressed={activeTab === tab.value} onClick={() => changeTab(tab.value)}
            className={`flex-1 px-2! ${activeTab === tab.value ? 'bg-[#bd93f9]!' : 'bg-transparent! text-[#ccc3d3]!'}`} />
        ))}
      </div>

      {isJob && category && <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>{category.title}</span>
        <Button to="/browse" text="عرض جميع الوظائف" />
      </div>}
      {loadError === activeTab ? <p role="status" className="text-sm text-[#ffb4ab]">تعذّر تحميل القائمة. حاول مرة أخرى.</p>
        : !items ? <p role="status" className="text-sm text-[#ccc3d3]">جاري تحميل القائمة...</p>
        : !visibleItems?.length && <p role="status" className="text-sm text-[#ccc3d3]">{isJob ? 'لا توجد وظائف لعرضها هنا.' : 'لا توجد إعلانات مهنيين لعرضها.'}</p>}
      {visibleItems?.map(item => isJob ? <JobListingCard key={item.id} job={normalizeJob(item)} /> : (
        <ListingCard key={item.id} title={item.name ?? ''} subtitle={item.role ?? ''} badge={item.availability ?? ''}
          icon="worker" subtitleIcon="briefcase" buttonText="عرض الملف" to={`/workers/${encodeURIComponent(item.id)}`}
          details={[
            { text: item.city, color: 'text-[#75d4e8]', icon: 'location' },
            { text: item.rating == null ? null : `التقييم: ${item.rating}`, color: 'text-[#d7baff]', icon: 'star' },
          ]} />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#1a1a2a] p-4">
        <div className="flex items-start gap-2">
          <Icon name="plus" size={22} />
          <div>
            <h2 className="font-semibold">{isJob ? 'تبحث عن موهبة خاصة؟' : 'تبحث عن فرصة عمل؟'}</h2>
            <p className="text-sm text-[#ccc3d3]">{isJob ? 'انشر إعلانك الوظيفي الآن مجاناً' : 'اعرض مهاراتك وتوفرك للعمل'}</p>
          </div>
        </div>
        {isJob
          ? <Button text="نشر وظيفة" to="/post-job" />
          : <Button text="أضف إعلانك" onClick={() => setShowWorkerForm(true)} />}
      </div>
      {!isJob && showWorkerForm && <PostListing onCreated={addWorker} onClose={() => setShowWorkerForm(false)} />}
    </PageLayout>
  )
}

export default Browse
