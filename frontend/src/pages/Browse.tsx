import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import Button from '../components/Button'
import Icon from '../components/Icon'
import ListingCard from '../components/ListingCard'
import PageLayout from '../components/PageLayout'
import PostListing from '../components/PostListing'
import { getDataFromServer, getRecords, JOBS_API_URL, WORKERS_API_URL, type ApiList } from '../components/api'
import type { Listing, ListingTab } from '../components/listings'

const tabs = [
  { value: 'jobs', label: 'الوظائف المتاحة', icon: 'briefcase' },
  { value: 'workers', label: 'الحرفيون والمهنيون', icon: 'worker' },
] as const

function PostingAge({ createdAt }: { createdAt?: string }) {
  const [now] = useState(Date.now)
  const postedAt = createdAt ? Date.parse(createdAt) : NaN
  if (Number.isNaN(postedAt)) return null

  const daysAgo = Math.max(0, Math.floor((now - postedAt) / 86400000))
  const age = new Intl.RelativeTimeFormat('ar', { numeric: 'auto' }).format(-daysAgo, 'day')
  return <time dateTime={createdAt} className="inline-flex items-center gap-2 text-xs"><Icon name="history" size={16} />أُضيفت {age}</time>
}

function Browse() {
  const [params, setParams] = useSearchParams()
  const activeTab = params.get('tab') === 'workers' ? 'workers' : 'jobs'
  const isJob = activeTab === 'jobs'
  const [listings, setListings] = useState<Record<ListingTab, Listing[]>>({ jobs: [], workers: [] })
  const [showWorkerForm, setShowWorkerForm] = useState(false)
  const [loadError, setLoadError] = useState<ListingTab | null>(null)

  function addWorker(listing: Listing) {
    setListings(previous => ({ ...previous, workers: [listing, ...previous.workers.filter(item => item.id !== listing.id)] }))
    setShowWorkerForm(false)
  }

  useEffect(() => {
    let request: AbortController | undefined

    async function loadListings() {
      request?.abort()
      const controller = new AbortController()
      request = controller
      const data = await getDataFromServer<ApiList<Listing>>(isJob ? JOBS_API_URL : WORKERS_API_URL, controller.signal).catch(() => null)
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
      <h1 className="text-xl font-bold md:hidden">تصفح الوظائف</h1>
      <div className="flex gap-2 rounded-lg bg-[#1e1e2e] p-1" role="group" aria-label="نوع التصفح">
        {tabs.map(tab => (
          <Button key={tab.value} text={tab.label} icon={tab.icon} aria-pressed={activeTab === tab.value}
            onClick={() => { setShowWorkerForm(false); setParams(tab.value === 'workers' ? { tab: 'workers' } : {}) }}
            className={`flex-1 px-2! ${activeTab === tab.value ? 'bg-[#bd93f9]!' : 'bg-transparent! text-[#ccc3d3]!'}`}
          />
        ))}
      </div>

      {loadError === activeTab && <p role="status" className="text-sm text-[#ffb4ab]">تعذّر تحميل القائمة. حاول مرة أخرى.</p>}
      {listings[activeTab].map(item => (
        <ListingCard key={item.id}
          title={(isJob ? item.title : item.name) ?? ''}
          subtitle={(isJob ? item.company : item.role) ?? ''}
          badge={(isJob ? item.status : item.availability) ?? ''}
          icon={isJob ? 'terminal' : 'worker'}
          subtitleIcon={isJob ? 'building' : 'briefcase'}
          details={isJob ? [
            { text: item.location ?? item.city, color: 'text-[#75d4e8]', icon: 'location' },
            { text: item.arrangement, color: 'text-[#ccc3d3]', icon: 'clock' },
            { text: item.pay, color: 'text-[#ffafd7]', icon: 'payment' },
          ] : [
            { text: item.city, color: 'text-[#75d4e8]', icon: 'location' },
            { text: item.rating == null ? null : `التقييم: ${item.rating}`, color: 'text-[#d7baff]', icon: 'star' },
          ]}
          note={isJob ? item.note : undefined}
          footer={isJob && <PostingAge createdAt={item.createdAt} />}
          buttonText={isJob ? 'تفاصيل الوظيفة' : 'عرض الملف'}
          to={`/${activeTab}/${encodeURIComponent(item.id)}`}
        />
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
