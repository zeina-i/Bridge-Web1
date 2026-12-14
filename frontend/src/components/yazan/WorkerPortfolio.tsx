import { useState } from 'react'
import Button from '../shared/Button'
import Icon from '../shared/Icon'

type Project = { title: string; category?: string; image?: string }
type Review = { name: string; rating: number; comment: string; createdAt?: string }
export type Worker = {
  name: string
  role: string
  city: string
  availability: string
  experience?: string
  experienceYears?: number
  bio?: string
  avatar?: string
  skills?: string | string[]
  rating?: number | string
  reviewCount?: number
  completedProjects?: number
  commitmentRate?: number
  verified?: boolean
  phone?: string
  email?: string
  projects?: Project[]
  reviews?: Review[]
}

function WorkerPortfolio({ projects = [], reviews = [] }: Pick<Worker, 'projects' | 'reviews'>) {
  const [showAll, setShowAll] = useState(false)
  return (
    <>
      <section className="rounded-xl bg-[#1e1e2e] p-4">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-semibold"><Icon name="portfolio" />نماذج مشاريع منجزة</h2>
          {projects.length > 4 && <Button text={showAll ? 'عرض أقل' : 'عرض الكل'} onClick={() => setShowAll(!showAll)} className="bg-transparent! p-0! text-xs! text-[#75d4e8]!" />}
        </div>
        {projects.length ? (
          <div className="grid grid-cols-2 gap-2">
            {(showAll ? projects : projects.slice(0, 4)).map((project, index) => (
              <article key={index} className="overflow-hidden rounded-lg bg-[#1a1a2a]">
                {project.image && <img src={project.image} alt={project.title} loading="lazy" className="aspect-[3/2] w-full object-cover" />}
                <div className="p-3"><p className="text-xs text-[#75d4e8]">{project.category}</p><h3 className="mt-1 text-sm font-semibold">{project.title}</h3></div>
              </article>
            ))}
          </div>
        ) : <p className="text-sm text-[#ccc3d3]">لم تُضف نماذج مشاريع بعد.</p>}
      </section>
      <section className="rounded-xl bg-[#1e1e2e] p-4">
        <h2 className="mb-4 flex items-center gap-2 font-semibold"><Icon name="message" />آخر تقييمات العملاء</h2>
        {reviews.length ? (
          <div className="flex flex-col gap-3">
            {reviews.slice(0, 3).map((review, index) => (
              <article key={index} className="rounded-lg bg-[#1a1a2a] p-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">{review.name}</h3>
                  <span className="text-sm text-[#ffafd7]" aria-label={`التقييم ${review.rating} من 5`}>{'★'.repeat(Math.max(0, Math.min(5, Math.round(review.rating))))}</span>
                </div>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#ccc3d3]">{review.comment}</p>
                {review.createdAt && <time dateTime={review.createdAt} className="mt-2 block text-xs text-[#ccc3d3]">{new Date(review.createdAt).toLocaleDateString('ar')}</time>}
              </article>
            ))}
          </div>
        ) : <p className="text-sm text-[#ccc3d3]">لا توجد تقييمات عملاء بعد.</p>}
      </section>
    </>
  )
}

export default WorkerPortfolio
