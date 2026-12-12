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

export function textList(value?: string | string[]) {
  if (Array.isArray(value)) return value
  return typeof value === 'string' ? value.split(/[,،\n]/).map(item => item.trim()).filter(Boolean) : []
}
