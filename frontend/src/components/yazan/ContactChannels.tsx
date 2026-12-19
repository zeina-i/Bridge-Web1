import Icon from '../shared/Icon'
import { phoneLink } from './contactLinks'

export type ContactInfo = {
  email: string
  phone: string
  address: string
  locationName: string
  faqs?: { question: string; answer: string }[]
}

const panel = 'rounded-xl bg-[#1e1e2e] p-4'

function ContactChannels({ info }: { info: ContactInfo | null | undefined }) {
  const phone = phoneLink(info?.phone)
  const whatsapp = phone.startsWith('+') ? phone.slice(1) : ''
  return (
    <section aria-labelledby="contact-channels" className="flex flex-col gap-3">
      <h2 id="contact-channels" className="text-sm font-semibold">قنوات التواصل</h2>

      {!info && <p role="status" className="text-sm text-[#ccc3d3]">معلومات التواصل غير متاحة حالياً.</p>}

      {info?.email && (
        <div className={panel}>
          <h3 className="flex items-center gap-2 font-semibold"><Icon name="mail" />البريد الإلكتروني</h3>
          <p dir="ltr" className="mt-1 break-all text-right font-mono text-sm text-[#d7baff]">{info.email}</p>
        </div>
      )}

      {info && phone && (
        <div className={panel}>
          <h3 className="flex items-center gap-2 font-semibold"><Icon name="message" />الدعم الهاتفي والواتساب</h3>
          <p dir="ltr" className="mt-1 text-right font-mono text-sm text-[#ccc3d3]">{info.phone}</p>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#292839] px-4 py-2 text-sm font-semibold text-[#75d4e8] hover:opacity-90">
              <Icon name="message" />
              واتساب فوري
            </a>
          )}
        </div>
      )}

      {info?.address && (
        <div className={panel}>
          <h3 className="flex items-center gap-2 font-semibold"><Icon name="location" />المقر الرئيسي</h3>
          <p className="mt-2 text-sm leading-6 text-[#ccc3d3]">{info.address}</p>
        </div>
      )}

      {info?.locationName && (
        <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl bg-[#0f0f1e] p-5 text-center font-semibold">
          <Icon name="location" size={23} />
          {info.locationName}
        </div>
      )}
    </section>
  )
}

export default ContactChannels
