import { useState } from 'react'
import Button from '../../components/shared/Button'
import ContactChannels, { type ContactInfo } from '../../components/yazan/ContactChannels'
import ContactForm from '../../components/yazan/ContactForm'
import Icon from '../../components/shared/Icon'
import PageLayout from '../../components/shared/PageLayout'
import { CONTACT_INFO_API_URL, getRecords, type ApiList } from '../../api/api'
import { useApiRequest } from '../../hooks/useApiData'

function Contact() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const { data, loading, error } = useApiRequest<ApiList<ContactInfo>>(CONTACT_INFO_API_URL)
  const info = data === undefined ? undefined : getRecords(data)[0] ?? null
  const questions = Array.isArray(info?.faqs) ? info.faqs : []

  return (
    <PageLayout title="تواصل معنا" backTo="/browse" backText="الرجوع للتصفح">
      <section className="rounded-xl bg-gradient-to-bl from-[#302b40] to-[#1e1e2e] p-5">
        <p className="text-xs text-[#d7baff]">مركز الدعم والتواصل المهني</p>
        <h1 className="mt-2 text-xl font-bold">نسعد بتواصلك معنا</h1>
        <p className="mt-3 text-sm leading-7 text-[#ccc3d3]">
          فريق منصة جسر جاهز لتقديم الدعم والإجابة على استفساراتك المهنية،
          سواء كنت باحثاً عن فرص أو صاحب منشأة.
        </p>
        <p className="mt-3 text-xs text-[#75d4e8]">نستقبل أسئلتك واقتراحاتك لتطوير تجربتك مع جسر</p>
      </section>

      {loading && <p role="status">جاري تحميل معلومات التواصل...</p>}
      {error && <p role="status" className="text-[#ffb4ab]">تعذّر تحميل معلومات التواصل. حاول مرة أخرى.</p>}
      {!loading && !error && <ContactChannels info={info} />}
      <ContactForm />

      {questions.length > 0 && (
        <section aria-labelledby="contact-faq" className="flex flex-col gap-3">
          <h2 id="contact-faq" className="flex items-center gap-2 font-semibold"><Icon name="question" />الأسئلة الشائعة السريعة</h2>
          {questions.map(({ question, answer }, index) => (
            <div key={question} className="rounded-xl bg-[#1e1e2e]">
              <Button
                aria-expanded={openQuestion === index}
                onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                className="flex w-full items-center justify-between gap-3 rounded-xl! bg-transparent! p-4! text-right text-[#e3e0f7]!"
              >
                {question}<Icon name="chevron-down" className={openQuestion === index ? 'rotate-180' : ''} />
              </Button>
              <p hidden={openQuestion !== index} className="px-4 pb-4 text-sm leading-7 text-[#ccc3d3]">
                {answer}
              </p>
            </div>
          ))}
        </section>
      )}
    </PageLayout>
  )
}

export default Contact
