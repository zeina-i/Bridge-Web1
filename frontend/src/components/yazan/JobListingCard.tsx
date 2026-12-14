import { useState } from 'react'
import Icon from '../shared/Icon'
import ListingCard from './ListingCard'
import type { JobListing } from '../shared/listings'

function PostingAge({ createdAt }: { createdAt?: string }) {
  const [now] = useState(Date.now)
  const postedAt = createdAt ? Date.parse(createdAt) : NaN
  if (Number.isNaN(postedAt)) return null
  const daysAgo = Math.max(0, Math.floor((now - postedAt) / 86_400_000))
  const age = new Intl.RelativeTimeFormat('ar', { numeric: 'auto' }).format(-daysAgo, 'day')
  return <time dateTime={createdAt} className="inline-flex items-center gap-2 text-xs"><Icon name="history" size={16} />أُضيفت {age}</time>
}

function JobListingCard({ job }: { job: JobListing }) {
  const badge = job.status === 'active' ? 'متاحة' : job.status === 'closed' ? 'مغلقة' : job.status

  return <ListingCard
    title={job.title || 'وظيفة بدون مسمى'} subtitle={job.company ?? ''} badge={badge ?? ''}
    icon="terminal" subtitleIcon="building" note={job.note}
    details={[
      { text: job.location, color: 'text-[#75d4e8]', icon: 'location' },
      { text: job.arrangement, color: 'text-[#ccc3d3]', icon: 'clock' },
      { text: job.pay, color: 'text-[#ffafd7]', icon: 'payment' },
    ]}
    footer={<PostingAge createdAt={job.createdAt} />}
    buttonText="تفاصيل الوظيفة" to={`/jobs/${encodeURIComponent(job.id)}`}
  />
}

export default JobListingCard