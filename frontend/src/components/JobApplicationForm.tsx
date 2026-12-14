import { useState, type FormEvent } from 'react'
import Button from './Button'
import Icon from './Icon'
import { postListing } from './api'
import { textList } from './listings'

const inputClass = 'mt-2 w-full rounded-lg bg-[#121221] p-3 text-sm text-[#e3e0f7]'
const applicationsUrl = (import.meta.env.VITE_APPLICATIONS_API_URL as string | undefined)?.trim()
const fields = [
  { name: 'name', label: 'الاسم الكامل', type: 'text', required: true, autoComplete: 'name', maxLength: 100 },
  { name: 'email', label: 'البريد الإلكتروني', type: 'email', required: true, autoComplete: 'email', maxLength: 254 },
  { name: 'portfolio', label: 'رابط السيرة الذاتية أو معرض الأعمال', type: 'url', required: false, maxLength: 300 },
  { name: 'skills', label: 'المهارات', type: 'text', required: false, maxLength: 300 },
]

export default function JobApplicationForm({ jobId }: { jobId: string }) {
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!applicationsUrl || sending || submitted) return
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const portfolio = String(data.get('portfolio') ?? '').trim()
    setError('')
    if (!name || (portfolio && !/^https?:\/\//i.test(portfolio))) {
      setError('أدخل اسمك، واستخدم رابطًا يبدأ بـ https:// أو http:// إذا أضفت رابطًا.')
      return
    }
    setSending(true)
    try {
      const saved = await postListing(applicationsUrl, {
        jobId, name, portfolio,
        email: String(data.get('email') ?? '').trim(),
        message: String(data.get('message') ?? '').trim(),
        skills: textList(String(data.get('skills') ?? '')),
        status: 'pending',
        appliedAt: new Date().toISOString(),
      })
      if (!saved?.id) throw new Error('Application was not saved')
      form.reset()
      setSubmitted(true)
    } catch {
      setError('تعذّر إرسال الطلب. حاول مرة أخرى.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="apply" className="scroll-mt-20 rounded-lg bg-[#1e1e2e] p-4">
      <h2 className="flex items-center gap-2 font-semibold"><Icon name="send" />التقديم المباشر</h2>
      {!applicationsUrl && <p className="mt-3 text-sm text-[#ccc3d3]">استقبال طلبات التقديم غير متاح حاليًا.</p>}
      {submitted ? <p role="status" className="mt-3 text-sm text-[#75d4e8]">تم إرسال طلبك للوظيفة.</p>
        : <form onSubmit={submit} className="mt-3">
          <fieldset disabled={sending || !applicationsUrl} className="flex flex-col gap-3 disabled:opacity-60">
            {fields.map(({ label, ...field }) => <label key={field.name} className="text-sm">
              {label}{field.required ? ' *' : ' (اختياري)'}
              <input {...field} className={inputClass} />
            </label>)}
            <label className="text-sm">رسالة قصيرة (اختياري)<textarea name="message" maxLength={1000} rows={4} className={inputClass} /></label>
            <Button type="submit" text={sending ? 'جاري الإرسال...' : 'قدّم الآن'} className="w-full" />
          </fieldset>
          {error && <p role="alert" className="mt-3 text-sm text-[#ffb4ab]">{error}</p>}
        </form>}
    </section>
  )
}
