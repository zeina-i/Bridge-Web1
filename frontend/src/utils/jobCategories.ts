import type { JobListing } from '../components/shared/listings'

const fields = [
  { id: 'design', pattern: /تصميم|جرافيك|فنون|design|graphic|ui\/ux/i },
  { id: 'health', pattern: /طب|صحة|صحي|تمريض|صيدل|health|medical|nurs|pharma/i },
  { id: 'logistics', pattern: /لوجست|نقل|مستودع|شحن|logistic|transport|warehouse/i },
  { id: 'business', pattern: /أعمال|اعمال|إدارة|ادارة|تسويق|محاسب|business|market|account|sales/i },
  { id: 'crafts', pattern: /حرف|نجار|كهرب|ميكانيك|لحام|فني|craft|electric|mechanic|technician/i },
  { id: 'it', pattern: /تقنية|معلومات|برمج|مطور|نظم|سيبراني|software|developer|frontend|backend|cyber|\bIT\b|\bweb\b/i },
]

export function jobCategory(job: JobListing) {
  if (job.category) return job.category
  const text = `${job.specialty ?? ''} ${job.title ?? ''}`
  return fields.find(field => field.pattern.test(text))?.id ?? ''
}
