import Button from './Button'
import { useState } from 'react'

const API_URL = 'https://6b0d6587895470b8a1602a6c.mockapi.io/api/v1'

type PostListingProps = {
  activeTab: string
  onClose: () => void
  onCreated: (listing: any, tab: string) => void
}

function PostListing({ activeTab, onClose, onCreated} : PostListingProps){
  const [data, setData] = useState<Record<string, string>>({})
  const isJob = activeTab === 'jobs'
  const titleField = isJob ? 'title' : 'name'
  const descriptionField = isJob ? 'note' : 'bio'
  const fields = isJob
  ? [['company', 'اسم الشركة'], ['city', 'المدينة'], ['location', 'مكان العمل'], ['arrangement', 'نوع الدوام'], ['pay', 'الراتب'], ['experience', 'الخبرة المطلوبة']]
  : [['role', 'المهنة'], ['city', 'المدينة'], ['availability', 'التوفر للعمل'], ['experience', 'الخبرة السابقة'], ['skills', 'المهارات']]

  async function handleSubmit() {
    const record = { ...data, createdAt: new Date().toISOString() }
    const url = `${API_URL}/${isJob? 'jobs' : 'workers'}`
    const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record),})
    if (!response.ok) return
    const saved = await response.json()
    onCreated(saved, activeTab)}

  return (
    <form onSubmit={(event) => { event.preventDefault(); void handleSubmit() }} className="mt-3 rounded-lg bg-[#1e1e2e] p-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-[#e3e0f7]">{isJob ? 'نشر وظيفة جديدة' : 'إضافة إعلان مهني'}</h2>
        <Button text="إغلاق" onClick={onClose} />
      </div>
      <label className="block text-sm text-[#ccc3d3]">
        {isJob ? 'المسمى الوظيفي' : 'الاسم'}
        <input name={titleField} value={data[titleField] ?? ''} onChange={(event) => setData({ ...data, [titleField]: event.target.value })} required className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
      </label>
      {fields.map(([name, label]) => (
        <label key={name} className="mt-3 block text-sm text-[#ccc3d3]">
          {label}
          <input name={name} value={data[name] ?? ''} onChange={(event) => setData({ ...data, [name]: event.target.value })} required className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
        </label>
      ))}
      <label className="mt-3 block text-sm text-[#ccc3d3]">
        {isJob ? 'وصف الوظيفة وملاحظات إضافية' : 'نبذة عنك'}
        <textarea name={descriptionField} value={data[descriptionField] ?? ''} onChange={(event) => setData({ ...data, [descriptionField]: event.target.value })} rows={3} className="mt-2 w-full rounded bg-[#121221] p-2 text-[#e3e0f7]" />
      </label>
      <Button type="submit" text={isJob ? 'نشر الوظيفة' : 'نشر الإعلان'} className="mt-3" />
    </form>
  )
}

export default PostListing
