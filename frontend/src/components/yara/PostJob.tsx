import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import PostJobInfo from './PostJobInfo';
import PostJobTip from './PostJobTip';
import PostJobBasicInfo from './PostJobBasicInfo';
import PostJobContract from './PostJobContract';
import PostJobSkills from './PostJobSkills';
import PostJobDescription from './PostJobDescription';
import Footer from './Footer';
import Message from './Message';
import { hasJobErrors, validateJob } from '../utils/validation';
import { Job, JobDraft, JobErrors, JobField, Selection } from '../types';

const emptyJob: JobDraft = {
  specialty: '', title: '', contractType: '', location: '', salary: '',
  skills: ['HTML', 'CSS'], description: ''
};

interface PostJobProps {
  onPublish: (job: JobDraft, onSuccess: (savedJob: Job) => void) => void;
  onSelect: (selection: Selection) => void;
}

function PostJob({ onPublish, onSelect }: PostJobProps) {
  const [job, setJob] = useState(emptyJob);
  const [errors, setErrors] = useState<JobErrors>({});
  const [published, setPublished] = useState<Job | null>(null);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  function changeField(name: JobField, value: string) {
    const nextJob = { ...job };
    nextJob[name] = value;
    setJob(nextJob);
    const nextErrors = { ...errors };
    nextErrors[name] = '';
    setErrors(nextErrors);
    setPublished(null);
    setSaveError('');
  }

  function changeSkills(skills: string[]) {
    setJob({ ...job, skills });
    setErrors({ ...errors, skills: '' });
    setPublished(null);
    setSaveError('');
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const nextErrors = validateJob(job);
    setErrors(nextErrors);
    setPublished(null);
    setSaveError('');

    if (hasJobErrors(nextErrors)) {
      return;
    }

    try {
      setSaving(true);
      await onPublish(job, savedJob => {
        setPublished(savedJob);
      });
      setJob(emptyJob);
      setErrors({});
    } catch (error) {
      setSaveError('تعذر نشر الوظيفة. تأكد من الاتصال وحاول مرة أخرى.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#070717] text-white">
      <Header title="Post New Job" back activePage="post-job" />
      <PostJobInfo />
      <PostJobTip />
      <form onSubmit={handleSubmit} noValidate>
        <fieldset className="min-w-0">
          <PostJobBasicInfo job={job} errors={errors} onChange={changeField} />
          <PostJobContract job={job} errors={errors} onChange={changeField} />
          <PostJobSkills skills={job.skills} error={errors.skills} onChange={changeSkills} />
          <PostJobDescription value={job.description} error={errors.description} onChange={value => changeField('description', value)} />
          {hasJobErrors(errors) && <Message type="error">يرجى تصحيح الحقول المطلوبة قبل النشر.</Message>}
          {saveError && <Message type="error">{saveError}</Message>}
          {published && <>
            <Message>{`تم نشر وظيفة "${published.title}" بنجاح.`}</Message>
            <Link to="/applicants" onClick={() => onSelect({ jobId: published.id })} className="text-cyan-300 underline mb-3 block">عرض المتقدمين على هذه الوظيفة</Link>
          </>}
          <div className="flex flex-wrap gap-3 mt-5">
            <button type="submit" disabled={saving} className="btn-primary">{saving ? 'جاري النشر...' : 'نشر الوظيفة'}</button>
            <Link to="/dashboard" className="rounded-lg bg-slate-700 px-5 py-2">العودة للوحة التحكم</Link>
          </div>
        </fieldset>
      </form>
      <Footer />
    </div>
  );
}
export default PostJob;