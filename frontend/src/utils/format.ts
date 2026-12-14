import type { Applicant, Job } from '../types.js';

export const statusLabels = {
  pending: 'قيد المراجعة',
  accepted: 'مقبول مبدئيًا',
  rejected: 'مرفوض',
  interview: 'مقابلة مجدولة'
};

export function formatDate(value: string | null | undefined, includeTime = false): string {
  if (!value) return 'تاريخ غير محدد';

  let result = '';
  const length = includeTime ? 16 : 10;
  for (let index = 0; index < length && index < value.length; index++) {
    const ch = value[index];
    if (ch === 'T') {
      result += ' ';
    } else {
      result += ch;
    }
  }
  if (includeTime && value.length > 0 && value[value.length - 1] === 'Z') {
    result += ' UTC';
  }
  return result;
}

export function getStats(jobs: Job[], applicants: Applicant[]) {
  return {
    activeJobs: jobs.filter(job => job.status === 'active').length,
    totalApplicants: applicants.length,
    underReview: applicants.filter(applicant => applicant.status === 'pending').length,
    accepted: applicants.filter(applicant => applicant.status === 'accepted').length,
    rejected: applicants.filter(applicant => applicant.status === 'rejected').length,
    interviews: applicants.filter(applicant => applicant.status === 'interview').length
  };
}

export function toUpper(text: string): string {
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (const character of text) {
    let next = character;
    for (let index = 0; index < lower.length; index++) {
      if (character === lower[index]) next = upper[index];
    }
    result += next;
  }
  return result;
}

export function normalizeText(text: string): string {
  let result = '';
  for (const character of text.trim()) {
    let value = character;
    if (character === 'أ' || character === 'إ' || character === 'آ') value = 'ا';
    if (character === 'ة') value = 'ه';
    if (character === 'ى') value = 'ي';
    const isTashkeel = character === 'ً' || character === 'ٌ' || character === 'ٍ' ||
      character === 'َ' || character === 'ُ' || character === 'ِ' || character === 'ّ' || character === 'ْ';
    if (!isTashkeel) {
      result += toUpper(value);
    }
  }
  return result;
}

export function matchesSearch(text: string, query: string): boolean {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return true;
  let part = '';
  const searchText = normalizeText(text);
  for (let index = 0; index < searchText.length; index++) {
    part += searchText[index];
    if (part.length > normalizedQuery.length) {
      let nextPart = '';
      for (let offset = 1; offset < part.length; offset++) {
        nextPart += part[offset];
      }
      part = nextPart;
    }
    if (part === normalizedQuery) return true;
  }
  return false;
}
