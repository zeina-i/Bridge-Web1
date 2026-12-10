import { useEffect, useState } from 'react'
import Button from '../components/Button'
import ContactChannels, { type ContactInfo } from '../components/ContactChannels'
import ContactForm from '../components/ContactForm'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CONTACT_INFO_API_URL, getDataFromServer } from '../components/api'

function Contact() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null)
  const [info, setInfo] = useState<ContactInfo | null>()
  const questions = Array.isArray(info?.faqs) ? info.faqs : []

  useEffect(() => {
    async function loadContactInfo() {
      const data = await getDataFromServer(CONTACT_INFO_API_URL).catch(() => null)
      const records = Array.isArray(data) ? data : data?.value
      setInfo(Array.isArray(records) ? records[0] ?? null : null)
    }
    void loadContactInfo()
  }, [])

  return (
    <div dir="rtl" lang="ar" className="flex min-h-screen flex-col bg-[#121221] text-[#e3e0f7]">
      <Navbar pageName="تواصل معنا" />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-3 sm:p-4">
        <Button
          text="الرجوع للتصفح"
          onClick={() => window.location.assign(window.location.pathname)}
          className="self-start"
        />
        <section className="rounded-xl bg-gradient-to-bl from-[#302b40] to-[#1e1e2e] p-5">
          <p className="text-xs text-[#d7baff]">مركز الدعم والتواصل المهني</p>
          <h1 className="mt-2 text-xl font-bold">نسعد بتواصلك معنا</h1>
          <p className="mt-3 text-sm leading-7 text-[#ccc3d3]">
            فريق منصة جسر جاهز لتقديم الدعم والإجابة على استفساراتك المهنية،
            سواء كنت باحثاً عن فرص أو صاحب منشأة.
          </p>
          <p className="mt-3 text-xs text-[#75d4e8]">نستقبل أسئلتك واقتراحاتك لتطوير تجربتك مع جسر</p>
        </section>

        <ContactChannels info={info} />
        <ContactForm />

        {questions.length > 0 && (
          <section aria-labelledby="contact-faq" className="flex flex-col gap-3">
            <h2 id="contact-faq" className="font-semibold">الأسئلة الشائعة السريعة</h2>
            {questions.map(({ question, answer }, index) => (
              <div key={question} className="rounded-xl bg-[#1e1e2e]">
                <Button
                  text={question}
                  onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  className="w-full rounded-xl! bg-transparent! p-4! text-right text-[#e3e0f7]!"/>
                <p hidden={openQuestion !== index} className="px-4 pb-4 text-sm leading-7 text-[#ccc3d3]">
                  {answer}
                </p>
              </div>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default Contact
