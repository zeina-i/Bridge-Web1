export type ListingTab = 'jobs' | 'workers'

export type Listing = {
  id: string
  title?: string
  company?: string
  status?: string
  location?: string
  arrangement?: string
  pay?: string
  note?: string
  createdAt?: string
  name?: string
  role?: string
  city?: string
  availability?: string
  rating?: number | string
}

export type JobListing = Listing & {
  category?: string
  specialty?: string
  contractType?: string
  salary?: string
  description?: string
  experience?: string
  responsibilities?: string | string[]
  skills?: string | string[]
  benefits?: string | string[]
}

export function jobStatusLabel(status?: string) {
  if (status === 'active') return 'متاحة'
  if (status === 'closed') return 'مغلقة'
  return status ?? ''
}

export function normalizeJob(job: JobListing): JobListing {
  return {
    ...job,
    location: job.location || job.city,
    arrangement: job.arrangement || job.contractType,
    pay: job.pay || job.salary,
    note: job.note || job.description,
  }
}

export function textList(value?: string | string[]) {
  if (Array.isArray(value)) return value
  return typeof value === 'string' ? value.split(/[,،\n]/).map(item => item.trim()).filter(Boolean) : []
}
