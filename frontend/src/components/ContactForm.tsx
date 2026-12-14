import { useState, type SubmitEvent } from 'react'
import Button from './Button'
import Icon from './Icon'

const WEB3FORMS_ACCESS_KEY = 'fb146460-086b-4004-9c87-68a1c53897c9'
const inquiryTypes = ['استفسار عام', 'دعم فني وتطوير', 'مشكلة تقديم', 'شراكة منشآت']
const contactFields = [
  { name: 'name', label: 'الاسم الكامل', placeholder: 'مثال: فيصل سالم', autoComplete: 'name' },
  { name: 'email', label: 'البريد الإلكتروني', placeholder: 'name@domain.com', autoComplete: 'email', type: 'email' },
]
const inputClass = 'mt-2 w-full rounded bg-[#0d0d1c] p-3 text-sm text-[#e3e0f7] placeholder:text-[#787386] focus:outline-2 focus:outline-[#75d4e8]'

function ContactForm() {
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')

  async function sendInquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const data = new FormData(form)
    data.set('access_key', WEB3FORMS_ACCESS_KEY)
    data.set('subject', 'استفسار من منصة جسر')
    setSending(true)
    setFeedback('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(20_000),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) {
        setFeedback(result.message || 'تعذّر إرسال الاستفسار. حاول مرة أخرى.')
        return
      }
      form.reset()
      setFeedback('تم إرسال استفسارك.')
    } catch {
      setFeedback('تعذّر تأكيد الإرسال. تحقّق من الاتصال وحاول مرة أخرى.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="rounded-xl bg-[#1e1e2e] p-4">
      <h2 className="flex items-center gap-2 font-semibold"><Icon name="mail" />نموذج إرسال استفسار مباشر</h2>
      <p className="mt-2 text-xs leading-6 text-[#ccc3d3]">
        أدخل بياناتك وتفاصيل استفسارك أو اقتراحك.
      </p>
      <form onSubmit={sendInquiry}>
        <fieldset disabled={sending} className="mt-5 flex flex-col gap-4">
          {contactFields.map(({ name, label, placeholder, autoComplete, type }) => (
            <label key={name} className="text-sm text-[#ccc3d3]">
              {label} *
              <input type={type} name={name} autoComplete={autoComplete} placeholder={placeholder}
                required className={inputClass} />
            </label>
          ))}
          <fieldset>
            <legend className="mb-2 text-sm text-[#ccc3d3]">نوع الاستفسار *</legend>
            <div className="grid grid-cols-2 gap-2">
              {inquiryTypes.map((type, index) => (
                <label
                  key={type}
                  className="cursor-pointer rounded bg-[#0d0d1c] p-3 text-center text-xs text-[#ccc3d3] has-checked:bg-[#333344] has-checked:text-[#d7baff]"
                >
                  <input type="radio" name="inquiryType" value={type} defaultChecked={index === 0}
                    className="me-2 accent-[#bd93f9]"
                  />
                  {type}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="text-sm text-[#ccc3d3]">
            تفاصيل الاستفسار أو الملاحظة *
            <textarea name="message" required rows={5}
              placeholder="اكتب استفسارك هنا مع أي تفاصيل تساعدنا على فهم طلبك..."
              className={inputClass}
            />
          </label>
          <Button type="submit" icon="send" text={sending ? 'جاري الإرسال...' : 'إرسال الاستفسار الآن'} className="w-full" />
        </fieldset>
        {feedback && <p role="status" className="mt-3 text-sm text-[#ccc3d3]">{feedback}</p>}
      </form>
    </section>
  )
}

export default ContactForm
