import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import PageLayout from '../components/PageLayout';
import Header from '../components/yara/Header';
import PostJobInfo from '../components/yara/PostJobInfo';
import PostJobTip from '../components/yara/PostJobTip';
import PostJobBasicInfo from '../components/yara/PostJobBasicInfo';
import PostJobContract from '../components/yara/PostJobContract';
import PostJobSkills from '../components/yara/PostJobSkills';
import PostJobDescription from '../components/yara/PostJobDescription';
import Footer from '../components/yara/Footer';
import Message from '../components/yara/Message';
import { hasJobErrors, validateJob } from '../utils/validation';
import type { Job, JobDraft, JobErrors, JobField, Selection } from '../types';

const emptyJob: JobDraft = {
  specialty: '', title: '', contractType: '', location: '', salary: '',
  skills: ['HTML', 'CSS'], description: ''
};

interface PostJobProps {
  fromBrowse?: boolean;
  onPublish: (job: JobDraft, onSuccess: (savedJob: Job, browseJobId?: string) => void) => void | Promise<void>;
  onSelect?: (selection: Selection) => void;
}

function PostJob({ fromBrowse = false, onPublish, onSelect }: PostJobProps) {
  const [job, setJob] = useState(emptyJob);
  const [errors, setErrors] = useState<JobErrors>({});
  const [published, setPublished] = useState<Job | null>(null);
  const [browseJobId, setBrowseJobId] = useState('');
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
    setBrowseJobId('');
    setSaveError('');
  }

  function changeSkills(skills: string[]) {
    setJob({ ...job, skills });
    setErrors({ ...errors, skills: '' });
    setPublished(null);
    setBrowseJobId('');
    setSaveError('');
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const nextErrors = validateJob(job);
    setErrors(nextErrors);
    setPublished(null);
    setBrowseJobId('');
    setSaveError('');

    if (hasJobErrors(nextErrors)) {
      return;
    }

    try {
      setSaving(true);
      await onPublish(job, (savedJob, syncedBrowseId = '') => {
        setPublished(savedJob);
        setBrowseJobId(syncedBrowseId);
      });
      setJob(emptyJob);
      setErrors({});
    } catch {
      setSaveError('تعذر نشر الوظيفة. تأكد من الاتصال وحاول مرة أخرى.');
    } finally {
      setSaving(false);
    }
  }

  const content = (
    <>
      <PostJobInfo />
      <PostJobTip />
      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={saving} className="min-w-0">
          <PostJobBasicInfo job={job} errors={errors} onChange={changeField} />
          <PostJobContract job={job} errors={errors} onChange={changeField} />
          <PostJobSkills skills={job.skills} error={errors.skills} onChange={changeSkills} />
          <PostJobDescription value={job.description} error={errors.description} onChange={value => changeField('description', value)} />
          {hasJobErrors(errors) && <Message type="error">يرجى تصحيح الحقول المطلوبة قبل النشر.</Message>}
          {saveError && <Message type="error">{saveError}</Message>}
          {published && <>
            <Message>{`تم نشر وظيفة "${published.title}" بنجاح.`}</Message>
            <div className="flex flex-wrap gap-2">
              {fromBrowse && browseJobId && (
                <Button to={`/jobs/${encodeURIComponent(browseJobId)}`} text="عرض تفاصيل الوظيفة" />
              )}
              <Link to={`/applicants?jobId=${encodeURIComponent(published.id)}`} onClick={() => onSelect?.({ jobId: published.id })} className="inline-flex min-h-10 items-center rounded-lg bg-slate-700 px-4 text-sm font-semibold text-white hover:bg-slate-600">
                عرض المتقدمين على هذه الوظيفة
              </Link>
            </div>
          </>}
          <div className="flex flex-wrap gap-3 mt-5">
            <Button type="submit" text={saving ? 'جاري النشر...' : 'نشر الوظيفة'} />
            {!fromBrowse && <Link to="/dashboard" className="rounded-lg bg-slate-700 px-5 py-2">العودة للوحة التحكم</Link>}
          </div>
        </fieldset>
      </form>
    </>
  );

  if (fromBrowse) {
    return <PageLayout title="نشر وظيفة" backTo="/browse" backText="العودة لتصفح الوظائف">
      <div className="flex flex-wrap gap-2">
        <Button to="/dashboard" text="لوحة تحكم الشركة" className="bg-[#292839]! text-[#e3e0f7]!" />
        <Button to="/applicants" text="إدارة المتقدمين" className="bg-[#292839]! text-[#e3e0f7]!" />
      </div>
      {content}
    </PageLayout>;
  }

  return (
    <div className="min-h-screen bg-[#070717] text-white">
      <Header title="Post New Job" back activePage="post-job" />
      {content}
      <Footer />
    </div>
  );
}
export default PostJob;
