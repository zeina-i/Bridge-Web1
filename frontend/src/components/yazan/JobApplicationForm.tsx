import { getSession } from '../../utils/session'
import { useState, type FormEvent } from 'react'
import Button from '../shared/Button'
import Icon from '../shared/Icon'
import { APPLICANTS_API_URL, postListing } from '../../api/api'
import { textList } from '../shared/listings'

const inputClass = 'mt-2 w-full rounded-lg bg-[#121221] p-3 text-sm text-[#e3e0f7]'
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
    if (sending || submitted) return
    if (getSession()?.role !== 'student') return setError('سجّل الدخول بحساب باحث عن عمل للمتابعة.')

    const data = new FormData(event.currentTarget)
    const readField = (field: string) => String(data.get(field) ?? '').trim()
    const name = readField('name')
    const portfolio = readField('portfolio')
    const link = portfolio.toLowerCase()
    const validPortfolio = !link || link.startsWith('https://') || link.startsWith('http://')
    if (!name || !validPortfolio) {
      setError('أدخل اسمك، واستخدم رابطًا يبدأ بـ https:// أو http:// إذا أضفت رابطًا.')
      return
    }

    setError('')
    setSending(true)
    const saved = await postListing(APPLICANTS_API_URL, {
      jobId, name, portfolio,
      email: readField('email'),
      message: readField('message'),
      skills: textList(readField('skills')),
      status: 'pending',
      appliedAt: new Date().toISOString(),
      specialty: '',
      qualification: '',
      university: '',
      experience: '',
      match: null,
      interviewAt: null,
      statusEvents: [],
    }).catch(() => null)
    setSending(false)

    if (!saved?.id) return setError('تعذّر إرسال الطلب. حاول مرة أخرى.')
    window.dispatchEvent(new Event('applications-updated'))
    setSubmitted(true)
  }

  return (
    <section id="apply" className="scroll-mt-20 rounded-lg bg-[#1e1e2e] p-4">
      <h2 className="flex items-center gap-2 font-semibold"><Icon name="send" />التقديم المباشر</h2>
      {submitted ? <p role="status" className="mt-3 text-sm text-[#75d4e8]">تم إرسال طلبك للوظيفة.</p>
        : <form onSubmit={submit} className="mt-3">
          <fieldset disabled={sending} className="flex flex-col gap-3 disabled:opacity-60">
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
