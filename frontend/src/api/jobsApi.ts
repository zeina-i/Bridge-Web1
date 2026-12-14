import type { Job } from '../types';
import { EMPLOYER_API_URL, JOBS_API_URL } from './api';

export const API_URL = EMPLOYER_API_URL;

interface RawJob {
  employerId?: string;
  company?: string;
  responsibilities?: string | string[];
  benefits?: string | string[];
  id: string;
  specialty?: string;
  title?: string;
  contractType?: string;
  arrangement?: string;
  location?: string;
  city?: string;
  salary?: string;
  pay?: string;
  skills?: string | string[];
  description?: string;
  note?: string;
  experience?: string;
  status?: string;
  createdAt?: string | null;
}

export function normalizeSkills(value: string | string[] | undefined): string[] {
  if (!value) {
    return [];
  }
  if (typeof value === 'string') {
    const result: string[] = [];
    let current = '';
    for (let i = 0; i < value.length; i++) {
      const ch = value[i];
      if (ch === ',' || ch === '،' || ch === '\n') {
        const trimmed = current.trim();
        if (trimmed) {
          result[result.length] = trimmed;
        }
        current = '';
      } else {
        current += ch;
      }
    }
    const last = current.trim();
    if (last) {
      result[result.length] = last;
    }
    return result;
  }
  return value;
}

function normalizeJobRecord(job: RawJob): Job {
  return {
    ...job,
    id: job.id,
    specialty: job.specialty ?? '',
    title: job.title ?? '',
    contractType: job.contractType || job.arrangement || '',
    location: job.location || job.city || '',
    salary: job.salary || job.pay || '',
    skills: normalizeSkills(job.skills),
    description: job.description || job.note || '',
    experience: job.experience ?? '',
    status: job.status === 'closed' ? 'closed' : 'active',
    createdAt: job.createdAt ?? null,
  };
}

export async function getJobs() {
  const response = await fetch(JOBS_API_URL, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('حدث خطأ أثناء جلب الوظائف');
  }
  const data = await response.json();
  const jobs: Job[] = [];
  if (typeof data === 'object' && data !== null && typeof data.length === 'number') {
    for (let i = 0; i < data.length; i++) {
      jobs[jobs.length] = normalizeJobRecord(data[i] as RawJob);
    }
  }
  return jobs;
}

export interface NewJobData {
  employerId: string;
  specialty: string;
  title: string;
  contractType: string;
  location: string;
  salary: string;
  skills: string[];
  description: string;
  experience: string;
  status: string;
  createdAt: string | null;
}

export async function addJob(job: NewJobData) {
  const response = await fetch(JOBS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(job)
  });
  if (!response.ok) {
    throw new Error('حدث خطأ أثناء نشر الوظيفة');
  }
  const data = await response.json();
  return normalizeJobRecord(data as RawJob);
}
