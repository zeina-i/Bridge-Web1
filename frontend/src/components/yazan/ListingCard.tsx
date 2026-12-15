import type { ReactNode } from 'react'
import Button from '../shared/Button'
import Icon from '../shared/Icon'

type ListingCardProps = {
  title: string
  subtitle: string
  badge: string
  details: { text: ReactNode; color: string; icon: string }[]
  buttonText: string
  to: string
  icon: string
  subtitleIcon: string
  note?: string
  footer?: ReactNode
}

function ListingCard({ title, subtitle, badge, details, buttonText, to, icon, subtitleIcon, note, footer }: ListingCardProps) {
  return (
    <article className="rounded-lg bg-[#1e1e2e] p-3 text-[#ccc3d3]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#333344]"><Icon name={icon} size={23} /></span>
          <div className="min-w-0">
            <h2 className="text-lg font-semibold break-words text-[#e3e0f7]">{title}</h2>
            <p className="flex items-center gap-1 text-sm"><Icon name={subtitleIcon} size={15} />{subtitle}</p>
          </div>
        </div>
        {badge && <span className="rounded bg-[#333344] p-2 text-xs text-[#75d4e8]">{badge}</span>}
      </div>

      <div className="my-3 flex flex-wrap gap-2 text-xs">
        {details.map(detail => detail.text && (
          <span key={detail.icon} className={`inline-flex items-center gap-1 rounded bg-[#0d0d1c] p-2 ${detail.color}`}>
            <Icon name={detail.icon} size={15} />{detail.text}
          </span>
        ))}
      </div>

      {note && <p className="text-xs">{note}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {footer}
        <Button to={to} className="ms-auto">
          <span className="inline-flex items-center gap-2">{buttonText}<Icon name="arrow-left" size={16} /></span>
        </Button>
      </div>
    </article>
  )
}

export default ListingCard
