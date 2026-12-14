export function phoneLink(value?: string) {
  if (typeof value !== 'string') return ''
  const digits = '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹'
  const phone = value.trim().replace(/[٠-٩۰-۹]/g, digit => String(digits.indexOf(digit) % 10)).replace(/[\s().-]/g, '')
  const international = phone.startsWith('00') ? `+${phone.slice(2)}` : phone
  return /^\+?\d{7,15}$/.test(international) ? international : ''
}
