import { useEffect, useState } from 'react';
import { getSession } from '../utils/session';
import { addJob, getJobs } from '../api/jobsApi';
import { getApplicants, saveApplicant } from '../api/applicantsApi';
import type { Applicant, ApplicantChange, Job, JobDraft, StatusEvent } from '../types';
import { hasJobErrors, normalizeSalary, validateJob } from '../utils/validation';

const emptyJobs: Job[] = [];
const emptyApplicants: Applicant[] = [];

export function useJobs(ownerId: string) {
  const [jobs, setJobs] = useState(emptyJobs);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function publishJob(jobData: JobDraft) {
    const user = getSession();
    if (!ownerId || user?.role !== 'employer' || user.ownerId !== ownerId) throw new Error('غير مصرح');
    if (hasJobErrors(validateJob(jobData))) {
      throw new Error('بيانات الوظيفة غير مكتملة.');
    }

    const skills: string[] = [];
    for (let i = 0; i < jobData.skills.length; i++) {
      const value = jobData.skills[i].trim();
      skills[skills.length] = value;
    }

    const newJob = {
      ...jobData,
      employerId: ownerId,
      title: jobData.title.trim(),
      specialty: jobData.specialty.trim(),
      location: jobData.location.trim(),
      description: jobData.description.trim(),
      salary: normalizeSalary(jobData.salary),
      skills: skills,
      experience: '',
      status: 'active',
      createdAt: new Date().toISOString()
    };

    try {
      setError('');
      const savedJob = await addJob(newJob);
      setJobs(previous => [...previous, savedJob]);
      return savedJob;
    } catch (error) {
      console.log('Error:', error);
      setError('تعذر نشر الوظيفة');
      throw error;
    }
  }

  useEffect(function () {
    async function loadJobs() {
      try {
        const result = await getJobs();
        setJobs(result.filter(job => ownerId && job.employerId === ownerId));
      } catch (error) {
        console.log('Error:', error);
        setError('تعذر جلب الوظائف');
      } finally {
        setLoading(false);
      }
    }

    void loadJobs();
    window.addEventListener('focus', loadJobs);
    return () => window.removeEventListener('focus', loadJobs);
  }, [ownerId]);

  return { jobs, loading, error, publishJob };
}

export function useApplicants(jobs: Job[]) {
  const [applicants, setApplicants] = useState(emptyApplicants);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function changeStatus(applicantId: string, change: ApplicantChange) {
    let selected: Applicant | null = null;
    for (let i = 0; i < applicants.length; i++) {
      if (applicants[i].id === applicantId) {
        selected = applicants[i];
      }
    }
    const user = getSession();
    if (user?.role !== 'employer' || !user.ownerId || !jobs.some(job => job.id === selected?.jobId && job.employerId === user.ownerId)) throw new Error('غير مصرح');
    if (!selected) {
      throw new Error('المتقدم غير موجود.');
    }
    if (change.status === 'interview' && !change.interviewAt) {
      throw new Error('موعد المقابلة مطلوب.');
    }

    let oldEvents: StatusEvent[] = [];
    if (selected.statusEvents) {
      oldEvents = selected.statusEvents;
    }
    const nextEvents = [...oldEvents];
    const newEvent: StatusEvent = {
      id: `${nextEvents.length + 1}`,
      status: change.status,
      interviewAt: change.interviewAt || null,
      createdAt: null
    };
    nextEvents[nextEvents.length] = newEvent;

    const updatedApplicant: Applicant = {
      ...selected,
      status: change.status,
      interviewAt: change.interviewAt || null,
      statusEvents: nextEvents
    };

    try {
      setError('');
      const savedApplicant = await saveApplicant(updatedApplicant);
      const nextApplicants: Applicant[] = [];
      for (let i = 0; i < applicants.length; i++) {
        if (applicants[i].id === applicantId) {
          nextApplicants[nextApplicants.length] = savedApplicant;
        } else {
          nextApplicants[nextApplicants.length] = applicants[i];
        }
      }
      setApplicants(nextApplicants);
    } catch (error) {
      console.log('Error:', error);
      setError('تعذر تحديث حالة المتقدم');
      throw error;
    }
  }

  useEffect(function () {
    let active = true;
    async function loadApplicants() {
      try {
        const result = await Promise.all(jobs.map(job => getApplicants(job.id)));
        if (active) setApplicants(result.flat());
      } catch (error) {
        console.log('Error:', error);
        setError('تعذر جلب المتقدمين');
      } finally {
        setLoading(false);
      }
    }

    void loadApplicants();
    window.addEventListener('focus', loadApplicants);
    window.addEventListener('applications-updated', loadApplicants);
    return () => {
      active = false;
      window.removeEventListener('focus', loadApplicants);
      window.removeEventListener('applications-updated', loadApplicants);
    };
  }, [jobs]);

  return { applicants, loading, error, changeStatus };
}
