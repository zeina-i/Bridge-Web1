import type { Applicant, ApplicantStatus, StatusEvent } from '../types';
import { normalizeSkills } from './jobsApi';
import { APPLICANTS_API_URL } from './api';

interface RawApplicant {
  email?: string;
  portfolio?: string;
  message?: string;
  id: string;
  jobId?: string;
  name?: string;
  specialty?: string;
  qualification?: string;
  university?: string;
  experience?: string;
  skills?: string | string[];
  match?: number | string;
  status?: string;
  interviewAt?: string | null;
  appliedAt?: string;
  statusEvents?: StatusEvent[];
}

const validStatuses: ApplicantStatus[] = ['pending', 'accepted', 'rejected', 'interview'];

function normalizeApplicant(item: RawApplicant): Applicant {
  let status: ApplicantStatus = 'pending';
  if (item.status && validStatuses.includes(item.status as ApplicantStatus)) {
    status = item.status as ApplicantStatus;
  }

  let statusEvents: StatusEvent[] | undefined = undefined;
  if (typeof item.statusEvents === 'object' && item.statusEvents !== null && typeof item.statusEvents.length === 'number') {
    statusEvents = item.statusEvents;
  }

  return {
    ...item,
    id: item.id,
    jobId: item.jobId ?? '',
    name: item.name ?? '',
    specialty: item.specialty ?? '',
    qualification: item.qualification ?? '',
    university: item.university ?? '',
    experience: item.experience ?? '',
    skills: normalizeSkills(item.skills),
    match: item.match == null || item.match === '' ? null : Number(item.match) || 0,
    status: status,
    interviewAt: item.interviewAt ?? null,
    appliedAt: item.appliedAt ?? '',
    statusEvents: statusEvents,
  };
}

export async function getApplicants(jobId: string) {
  const response = await fetch(APPLICANTS_API_URL + '?' + new URLSearchParams({ jobId }), { cache: 'no-store' });
  if (response.status === 404) return [];
  if (!response.ok) {
    throw new Error('حدث خطأ أثناء جلب المتقدمين');
  }
  const data = await response.json();
  const applicants: Applicant[] = [];
  if (typeof data === 'object' && data !== null && typeof data.length === 'number') {
    for (let i = 0; i < data.length; i++) {
      applicants[applicants.length] = normalizeApplicant(data[i] as RawApplicant);
    }
  }
  return applicants.filter(item => item.jobId === jobId);
}

export async function saveApplicant(applicant: Applicant) {
  const response = await fetch(APPLICANTS_API_URL + '/' + encodeURIComponent(applicant.id), {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(applicant)
  });
  if (!response.ok) {
    throw new Error('حدث خطأ أثناء تحديث المتقدم');
  }
  const data = await response.json();
  return normalizeApplicant(data as RawApplicant);
}
