import Button from './Button'

const inquiryTypes = ['استفسار عام', 'دعم فني وتطوير', 'مشكلة تقديم', 'شراكة منشآت']
const contactFields = [
  { name: 'name', label: 'الاسم الكامل', placeholder: 'مثال: فيصل سالم', autoComplete: 'name' },
  { name: 'email', label: 'البريد الإلكتروني', placeholder: 'name@domain.com', autoComplete: 'email', type: 'email' },
]
const inputClass = 'mt-2 w-full rounded bg-[#0d0d1c] p-3 text-sm text-[#e3e0f7] placeholder:text-[#787386] focus:outline-2 focus:outline-[#75d4e8]'

function ContactForm() {
  return (
    <section className="rounded-xl bg-[#1e1e2e] p-4">
      <h2 className="font-semibold">نموذج إرسال استفسار مباشر</h2>
      <p className="mt-2 text-xs leading-6 text-[#ccc3d3]">
        أدخل بياناتك وتفاصيل استفسارك أو اقتراحك.
      </p>
      <div>
        <fieldset className="mt-5 flex flex-col gap-4">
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
          <Button text="إرسال الاستفسار الآن" className="w-full" />
        </fieldset>
      </div>
    </section>
  )
}

export default ContactForm
