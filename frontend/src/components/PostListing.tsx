import Button from './Button'
import { useState } from 'react'
import { WORKERS_API_URL, postListing } from './api'
import type { Listing } from './listings'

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
  const [error, setError] = useState(false)

  async function handleSubmit() {
    if (saving) return
    setSaving(true)
    setError(false)
    const record = { ...data, createdAt: new Date().toISOString() }
    const saved: Listing | null = await postListing(WORKERS_API_URL, record).catch(() => null)
    setSaving(false)
    if (saved?.id) onCreated(saved)
    else setError(true)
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
      <label className="mt-3 block text-sm text-[#ccc3d3]">
        نبذة عنك
        <textarea name="bio" value={data.bio ?? ''} onChange={(event) => setData({ ...data, bio: event.target.value })} rows={3} className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
      </label>
      <fieldset disabled={saving} className="mt-3">
        <Button type="submit" text={saving ? 'جاري النشر...' : 'نشر الإعلان'} />
      </fieldset>
      {error && <p role="status" className="mt-2 text-sm text-[#ffb4ab]">تعذّر نشر الإعلان. حاول مرة أخرى.</p>}
    </form>
  )
}

export default PostListing
