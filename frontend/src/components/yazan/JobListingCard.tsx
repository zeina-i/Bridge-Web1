import Icon from '../shared/Icon'
import ListingCard from './ListingCard'
import { jobStatusLabel, type JobListing } from '../shared/listings'

function PostingDate({ createdAt }: { createdAt?: string }) {
  if (!createdAt) return null
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return null
  return <time dateTime={createdAt} className="inline-flex items-center gap-2 text-xs"><Icon name="history" size={16} />تاريخ النشر: {date.toLocaleDateString('ar')}</time>
}

function JobListingCard({ job }: { job: JobListing }) {
  const badge = jobStatusLabel(job.status)

  return <ListingCard
    title={job.title || 'وظيفة بدون مسمى'} subtitle={job.company ?? ''} badge={badge}
    icon="terminal" subtitleIcon="building" note={job.note}
    details={[
      { text: job.location, color: 'text-[#75d4e8]', icon: 'location' },
      { text: job.arrangement, color: 'text-[#ccc3d3]', icon: 'clock' },
      { text: job.pay, color: 'text-[#ffafd7]', icon: 'payment' },
    ]}
    footer={<PostingDate createdAt={job.createdAt} />}
    buttonText="تفاصيل الوظيفة" to={`/jobs/${encodeURIComponent(job.id)}`}
  />
}

export default JobListingCard
