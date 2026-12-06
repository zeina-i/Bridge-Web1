import { useEffect, useState } from 'react'
import Button from '../components/Button'
import Footer from '../components/Footer'
import ListingCard from '../components/ListingCard'
import Navbar from '../components/Navbar'
import PostListing from '../components/PostListing'
import { getDataFromServer, JOBS_API_URL, WORKERS_API_URL } from '../components/api'
const START_TAB = new URLSearchParams(window.location.search).get('tab') === 'workers' ? 'workers' : 'jobs'
function PostingAge({ createdAt }: { createdAt?: string }) {
  if (!createdAt) return null

  const postedAt = Date.parse(createdAt)
  if (Number.isNaN(postedAt)) return null
  const daysAgo = Math.max(0, Math.floor((Date.now() - postedAt) / 86400000))
  const age = new Intl.RelativeTimeFormat('ar', { numeric: 'auto' }).format(-daysAgo, 'day')
  return <time dateTime={createdAt} className="text-xs text-[#ccc3d3]">أُضيفت {age}</time>
}

function Browse() {
  const [jobs, setJobs] = useState<any[]>([])
  const [workers, setWorkers] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState(START_TAB)
  const [showForm, setShowForm] = useState(false)
  function addListing(listing: any, tab: string) {
    const updateList = tab === 'jobs' ? setJobs : setWorkers
    updateList((previous) => [listing, ...previous])
    setShowForm(false)
  }
  useEffect(() => {
    const loadListings = async () => {
      const data = await getDataFromServer(activeTab === 'jobs' ? JOBS_API_URL : WORKERS_API_URL)
      const updateList = activeTab === 'jobs' ? setJobs : setWorkers
      updateList(Array.isArray(data) ? data : Array.isArray(data?.value) ? data.value : [])
    }
    loadListings()
    window.addEventListener('focus', loadListings)
    return () => window.removeEventListener('focus', loadListings)
  }, [activeTab])
  return (
    <div className="flex min-h-screen flex-col bg-[#121221]" dir="rtl" lang="ar">
      <Navbar pageName="تصفح الوظائف" />
      <main className="mx-auto w-full max-w-3xl flex-1 p-4">
        <div className="mb-4 flex gap-2 rounded-lg bg-[#1e1e2e] p-1" role="group" aria-label="نوع التصفح">
          <Button text="الوظائف المتاحة" onClick={() => setActiveTab('jobs')} className={`flex-1 rounded-md! px-3! ${activeTab === 'jobs' ? 'bg-[#bd93f9]!' : 'bg-transparent! text-[#ccc3d3]!'}`} />
          <Button text="الحرفيون والمهنيون" onClick={() => setActiveTab('workers')} className={`flex-1 rounded-md! px-3! ${activeTab === 'workers' ? 'bg-[#bd93f9]!' : 'bg-transparent! text-[#ccc3d3]!'}`} />
        </div>

        {activeTab === 'jobs' ? (
          <div className="flex flex-col gap-4">
            {jobs.map((job: any) => (
              <ListingCard key={job.id} title={job.title} subtitle={job.company}
                badge={job.status}
                details={[
                  { text: job.location, color: 'text-[#75d4e8]' },
                  { text: job.arrangement, color: 'text-[#ccc3d3]' },
                  { text: job.pay, color: 'text-[#ffafd7]' },
                ]}
                note={job.note}
                footer={<PostingAge createdAt={job.createdAt} />}
                buttonText="تفاصيل الوظيفة"
                onClick={() => window.location.assign(`?job=${encodeURIComponent(job.id)}`)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {workers.map((worker: any) => (
              <ListingCard key={worker.id} title={worker.name} subtitle={worker.role}
                badge={worker.availability}
                details={[
                  { text: worker.city, color: 'text-[#75d4e8]' },
                  { text: <>التقييم: {worker.rating}</>, color: 'text-[#d7baff]' },
                ]}
                buttonText="عرض الملف"
                onClick={() => window.location.assign(`?worker=${encodeURIComponent(worker.id)}`)}
              />
            ))}
          </div>
        )}
        <div className="mt-3 flex items-center justify-between rounded-lg bg-[#1a1a2a] p-4">
          <div>
            <h2 className="font-semibold text-[#e3e0f7]">{activeTab === 'jobs' ? 'تبحث عن موهبة خاصة؟' : 'تبحث عن فرصة عمل؟'}</h2>
            <p className="text-sm text-[#ccc3d3]">{activeTab === 'jobs' ? 'انشر إعلانك الوظيفي الآن مجاناً' : 'اعرض مهاراتك وتوفرك للعمل'}</p>
          </div>
          <Button text={activeTab === 'jobs' ? 'نشر وظيفة' : 'أضف إعلانك'} onClick={() => setShowForm(true)} />
        </div>
        {showForm && <PostListing key={activeTab} activeTab={activeTab} onCreated={addListing} onClose={() => setShowForm(false)} />}
      </main>
      <Footer/>
    </div>
  )
}

export default Browse
