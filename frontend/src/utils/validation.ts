import type { JobDraft, JobErrors } from '../types.js';
import { toUpper } from './format.js';

export const contractTypes = ['دوام كامل', 'دوام جزئي', 'تدريب تعاوني', 'عمل حر / عقود'];

export function normalizeSalary(value: string): string {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let result = '';
  for (const character of value.trim()) {
    let digit = -1;
    for (let index = 0; index < arabicDigits.length; index++) {
      if (arabicDigits[index] === character) digit = index;
    }
    result += digit >= 0 ? '' + digit : character;
  }
  return result;
}

function validAmount(value: string): boolean {
  const amount = value.trim();
  let decimal = false;
  let decimals = 0;
  if (!amount || amount[0] === '.' || amount[amount.length - 1] === '.') return false;
  for (const character of amount) {
    if (character === '.' && !decimal) decimal = true;
    else if (character >= '0' && character <= '9') {
      if (decimal) decimals++;
    } else return false;
  }
  return decimals <= 2 && Number(amount) > 0;
}

function validSalary(value: string): boolean {
  const salary = normalizeSalary(value);
  let first = '';
  let second = '';
  let range = false;
  for (const character of salary) {
    if (character === '-') {
      if (range) return false;
      range = true;
    } else if (range) second += character;
    else first += character;
  }
  return validAmount(first) && (!range || (validAmount(second) && Number(first) <= Number(second)));
}

export function validateJob(job: JobDraft): JobErrors {
  const errors: JobErrors = {};
  if (job.specialty.trim().length < 2 || job.specialty.length > 100) errors.specialty = 'أدخل مجالًا من حرفين إلى 100 حرف.';
  if (job.title.trim().length < 3 || job.title.length > 100) errors.title = 'أدخل مسمى من 3 إلى 100 حرف.';
  let knownType = false;
  for (const type of contractTypes) {
    if (type === job.contractType) knownType = true;
  }
  if (!knownType) errors.contractType = 'اختر نوع التعاقد.';
  if (job.location.trim().length < 2 || job.location.length > 150) errors.location = 'أدخل مكان العمل (حرفان إلى 150 حرفًا).';
  if (job.salary.length > 40 || !validSalary(job.salary)) errors.salary = 'أدخل مبلغًا موجبًا أو نطاقًا تصاعديًا، مثل 4000 - 7000.';
  const seen: string[] = [];
  let validSkills = job.skills.length >= 1 && job.skills.length <= 20;
  for (const skill of job.skills) {
    const normalized = toUpper(skill.trim());
    let exists = false;
    for (const previous of seen) {
      if (previous === normalized) exists = true;
    }
    if (!normalized || skill.length > 40 || exists) validSkills = false;
    seen[seen.length] = normalized;
  }
  if (!validSkills) errors.skills = 'أضف من 1 إلى 20 مهارة غير فارغة وغير مكررة (40 حرفًا كحد أقصى للمهارة).';
  if (job.description.trim().length < 20 || job.description.length > 5000) errors.description = 'اكتب وصفًا من 20 إلى 5000 حرف.';
  return errors;
}

export function hasJobErrors(errors: JobErrors): boolean {
  if (errors.specialty || errors.title || errors.contractType || errors.location ||
    errors.salary || errors.skills || errors.description) {
    return true;
  }
  return false;
}
