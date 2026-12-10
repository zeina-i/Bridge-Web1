import Button from './Button'

export type ContactInfo = {
  email: string
  phone: string
  address: string
  locationName: string
  faqs?: { question: string; answer: string }[]
}

const panel = 'rounded-xl bg-[#1e1e2e] p-4'

function ContactChannels({ info }: { info: ContactInfo | null | undefined }) {
  return (
    <section aria-labelledby="contact-channels" className="flex flex-col gap-3">
      <h2 id="contact-channels" className="text-sm font-semibold">قنوات التواصل</h2>

      {!info && <p role="status" className="text-sm text-[#ccc3d3]">
        {info === undefined ? 'جاري تحميل معلومات التواصل...' : 'معلومات التواصل غير متاحة حالياً.'}
      </p>}

      {info?.email && (
        <div className={panel}>
          <h3 className="font-semibold">البريد الإلكتروني</h3>
          <p dir="ltr" className="mt-1 text-right font-mono text-sm text-[#d7baff]">{info.email}</p>
          <Button text="فتح تطبيق البريد" className="mt-3 w-full bg-[#292839]! text-[#e3e0f7]!" />
        </div>
      )}

      {info?.phone && (
        <div className={panel}>
          <h3 className="font-semibold">الدعم الهاتفي والواتساب</h3>
          <p dir="ltr" className="mt-1 text-right font-mono text-sm text-[#ccc3d3]">{info.phone}</p>
          <div className="mt-3 flex gap-2">
            <Button
              text="واتساب فوري"
              className="flex-1 bg-[#292839]! text-[#75d4e8]!"
            />
            <Button
              text="اتصال هاتفي"
              className="flex-1 bg-[#292839]! text-[#e3e0f7]!"
            />
          </div>
        </div>
      )}

      {info?.address && (
        <div className={panel}>
          <h3 className="font-semibold">المقر الرئيسي</h3>
          <p className="mt-2 text-sm leading-6 text-[#ccc3d3]">{info.address}</p>
        </div>
      )}

      {info?.locationName && (
        <div className="flex min-h-40 items-center justify-center rounded-xl bg-[#0f0f1e] p-5 text-center font-semibold">
          {info.locationName}
        </div>
      )}
    </section>
  )
}

export default ContactChannels
