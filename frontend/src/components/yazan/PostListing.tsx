import { getSession } from '../../utils/session'
import Button from '../shared/Button'
import { useState } from 'react'
import { WORKERS_API_URL, postListing } from '../../api/api'
import type { Listing } from '../shared/listings'
import { phoneLink } from './contactLinks'

type PostListingProps = {
  onClose: () => void
  onCreated: (listing: Listing) => void
}

const fields = [
  ['role', 'المهنة'],
  ['city', 'المدينة'],
  ['availability', 'التوفر للعمل'],
  ['experience', 'الخبرة السابقة'],
  ['skills', 'المهارات'],
]

function PostListing({ onClose, onCreated }: PostListingProps) {
  const [data, setData] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit() {
    if (saving) return
    if (getSession()?.role !== 'student') { setError('سجّل الدخول بحساب باحث عن عمل للمتابعة.'); return }
    const email = data.email?.trim() ?? ''
    const phone = phoneLink(data.phone)
    if (!email && !phone) {
      setError('أدخل بريدًا إلكترونيًا أو رقم هاتف صحيحًا ليستطيع أصحاب العمل التواصل معك.')
      return
    }
    if (data.phone?.trim() && !phone) {
      setError('تأكد من رقم الهاتف أو اترك الحقل فارغًا إذا أضفت بريدًا إلكترونيًا.')
      return
    }
    setSaving(true)
    setError('')
    const record = { ...data, email, phone, rating: 0, createdAt: new Date().toISOString() }
    const saved: Listing | null = await postListing(WORKERS_API_URL, record).catch(() => null)
    setSaving(false)
    if (saved?.id) onCreated(saved)
    else setError('تعذّر نشر الإعلان. حاول مرة أخرى.')
  }

  return (
    <form onSubmit={(event) => { event.preventDefault(); void handleSubmit() }} className="mt-3 rounded-lg bg-[#1e1e2e] p-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#e3e0f7]">إضافة إعلان مهني</h2>
        <Button text="إغلاق" onClick={onClose} />
      </div>
      <label className="block text-sm text-[#ccc3d3]">
        الاسم
        <input name="name" value={data.name ?? ''} onChange={(event) => setData({ ...data, name: event.target.value })} required className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
      </label>
      {fields.map(([name, label]) => (
        <label key={name} className="mt-3 block text-sm text-[#ccc3d3]">
          {label}
          <input name={name} value={data[name] ?? ''} onChange={(event) => setData({ ...data, [name]: event.target.value })} required className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
        </label>
      ))}
      <fieldset className="mt-3 grid gap-3 sm:grid-cols-2">
        <legend className="text-sm text-[#ccc3d3]">أضف وسيلة تواصل واحدة على الأقل. ستظهر وسائل التواصل في ملفك.</legend>
        <label className="text-sm text-[#ccc3d3]">
          البريد الإلكتروني
          <input name="email" type="email" autoComplete="email" value={data.email ?? ''} onChange={event => setData({ ...data, email: event.target.value })} className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
        </label>
        <label className="text-sm text-[#ccc3d3]">
          رقم الهاتف
          <input name="phone" type="tel" autoComplete="tel" dir="ltr" value={data.phone ?? ''} onChange={event => setData({ ...data, phone: event.target.value })} className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
        </label>
      </fieldset>
      <label className="mt-3 block text-sm text-[#ccc3d3]">
        نبذة عنك
        <textarea name="bio" value={data.bio ?? ''} onChange={(event) => setData({ ...data, bio: event.target.value })} rows={3} className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
      </label>
      <fieldset disabled={saving} className="mt-3">
        <Button type="submit" text={saving ? 'جاري النشر...' : 'نشر الإعلان'} />
      </fieldset>
      {error && <p role="alert" className="mt-2 text-sm text-[#ffb4ab]">{error}</p>}
    </form>
  )
}

export default PostListing
