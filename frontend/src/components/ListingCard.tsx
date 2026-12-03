import type { ReactNode } from 'react'
import Button from './Button'

type ListingCardProps = {
  title: string
  subtitle: string
  badge: string
  details: { text: ReactNode; color: string }[]
  buttonText: string
  onClick?: () => void
  note?: string
  footer?: ReactNode
}

function ListingCard({ title, subtitle, badge, details, buttonText, onClick, note, footer }: ListingCardProps) {
  return (
    <article className="rounded-lg bg-[#1e1e2e] p-3 text-[#ccc3d3]">
      <div className="flex justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#e3e0f7]">{title}</h2>
          <p className="text-sm">{subtitle}</p>
        </div>
        <span className="self-start rounded bg-[#333344] p-2 text-xs text-[#75d4e8]">{badge}</span>
      </div>

      <div className="my-3 flex flex-wrap gap-2 text-xs">
        {details.map((detail, index) => <span 
        key={index} className={`rounded bg-[#0d0d1c] p-2 ${detail.color}`}>{detail.text}
        </span>)}
      </div>

      {note && <p className="text-xs">{note}</p>}
      <div className="mt-3 flex">
        {footer}
        <Button text={buttonText} onClick={onClick} className="ms-auto" />
      </div>
    </article>
  )
}

export default ListingCard
