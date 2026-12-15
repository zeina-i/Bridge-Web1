export type ApplicantStatus = 'pending' | 'accepted' | 'rejected' | 'interview';

export interface Company {
  id: string;
  name: string;
  registerNumber: string;
  description: string;
}

export interface JobDraft {
  company?: string;
  specialty: string;
  title: string;
  contractType: string;
  location: string;
  salary: string;
  skills: string[];
  description: string;
}

export interface Job extends JobDraft {
  employerId?: string;
  id: string;
  experience: string;
  status: 'active' | 'closed';
  createdAt: string | null;
}

export interface StatusEvent {
  id: string;
  status: ApplicantStatus;
  interviewAt: string | null;
  createdAt: string | null;
}

export interface Applicant {
  email?: string;
  portfolio?: string;
  message?: string;
  id: string;
  jobId: string;
  name: string;
  specialty: string;
  qualification: string;
  university: string;
  experience: string;
  skills: string[];
  match: number | null;
  status: ApplicantStatus;
  interviewAt: string | null;
  appliedAt: string;
  statusEvents?: StatusEvent[];
}

export interface Activity {
  id: string;
  type: 'job' | 'applicant' | 'status';
  jobId: string;
  applicantId?: string | null;
  text: string;
  status?: ApplicantStatus;
  interviewAt?: string | null;
  createdAt: string | null;
}

export interface Selection {
  jobId?: string;
  status?: string;
  applicantId?: string | null;
}

export interface ApplicantFilters {
  jobId: string;
  status: string;
  applicantId: string;
  search: string;
}


export interface ApplicantChange {
  status: ApplicantStatus;
  interviewAt: string | null;
}

export interface UpdateProps {
  onUpdate: (id: string, changes: ApplicantChange) => void;
}

export type JobField = 'specialty' | 'title' | 'contractType' | 'location' | 'salary' | 'description';

export interface JobErrors {
  specialty?: string;
  title?: string;
  contractType?: string;
  location?: string;
  salary?: string;
  skills?: string;
  description?: string;
}

export interface JobSectionProps {
  job: JobDraft;
  errors: JobErrors;
  onChange: (field: JobField, value: string) => void;
}
