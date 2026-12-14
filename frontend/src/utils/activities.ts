import type { Activity, Applicant, Job } from '../types';
import { statusLabels } from './format';

export function makeActivities(jobs: Job[], applicants: Applicant[]): Activity[] {
  const list: Activity[] = [];

  for (let i = applicants.length - 1; i >= 0; i--) {
    const applicant = applicants[i];
    const events = applicant.statusEvents;
    if (events) {
      for (let j = events.length - 1; j >= 0; j--) {
        const event = events[j];
        let text = 'تم تحديث حالة طلب ' + applicant.name + ' إلى ' + statusLabels[event.status];
        if (event.status === 'interview') {
          text = 'تم تحديد مقابلة لـ ' + applicant.name;
        }
        const item: Activity = {
          id: 'status-' + applicant.id + '-' + event.id,
          type: 'status',
          text: text,
          jobId: applicant.jobId,
          applicantId: applicant.id,
          status: event.status,
          interviewAt: event.interviewAt,
          createdAt: event.createdAt
        };
        list[list.length] = item;
      }
    }
  }

  for (let i = jobs.length - 1; i >= 0; i--) {
    const job = jobs[i];
    const item: Activity = {
      id: 'job-' + job.id,
      type: 'job',
      text: 'تم نشر وظيفة ' + job.title,
      jobId: job.id,
      createdAt: job.createdAt
    };
    list[list.length] = item;
  }

  for (let i = 0; i < applicants.length; i++) {
    const applicant = applicants[i];
    const item: Activity = {
      id: 'applicant-' + applicant.id,
      type: 'applicant',
      text: 'وصل طلب توظيف جديد من ' + applicant.name,
      jobId: applicant.jobId,
      applicantId: applicant.id,
      createdAt: applicant.appliedAt
    };
    list[list.length] = item;
  }

  return list;
}
