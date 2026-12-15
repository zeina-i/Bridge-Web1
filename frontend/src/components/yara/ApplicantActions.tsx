import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Applicant, ApplicantStatus, UpdateProps } from '../../types';
import FormField from './FormField';
import Message from './Message';

interface ApplicantActionsProps extends UpdateProps {
  applicant: Applicant;
  compact?: boolean;
}

function ApplicantActions({ applicant, onUpdate, compact = false }: ApplicantActionsProps) {
  const [scheduling, setScheduling] = useState(false);
  const [interviewDate, setInterviewDate] = useState('');
  const [error, setError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function update(status: ApplicantStatus, interviewAt: string | null = null) {
    if (saving) return;
    try {
      setSaving(true);
      setError('');
      setSaveError('');
      setMessage('');
      await onUpdate(applicant.id, { status, interviewAt });
      setMessage('تم تحديث حالة المتقدم بنجاح.');
      setScheduling(false);
    } catch (error) {
      console.log('Error:', error);
      setSaveError('تعذر تحديث حالة المتقدم. تأكد من الاتصال وحاول مرة أخرى.');
    } finally {
      setSaving(false);
    }
  }

  function schedule(event: FormEvent) {
    event.preventDefault();
    if (!interviewDate) { setError('اختر تاريخًا ووقتًا صحيحين للمقابلة.'); return; }
    update('interview', interviewDate);
  }

  return <div>
    <div className="flex flex-wrap gap-3 mt-3">
      <button type="button" disabled={saving || applicant.status === 'accepted'} onClick={() => update('accepted')}
        className="bg-green-900/40 text-green-300 px-4 py-2 rounded-lg hover:bg-green-800/60 transition">✔ قبول مبدئي</button>
      {!compact && <>
        <button type="button" disabled={saving || applicant.status === 'rejected'} onClick={() => update('rejected')}
          className="bg-red-900/40 text-red-300 px-4 py-2 rounded-lg hover:bg-red-800/60 transition">✕ رفض الطلب</button>
        <button type="button" disabled={saving} aria-expanded={scheduling}
          onClick={() => { setScheduling(true); setInterviewDate(applicant.interviewAt || ''); setError(''); setSaveError(''); setMessage(''); }}
          className="bg-purple-900/40 text-purple-300 px-4 py-2 rounded-lg hover:bg-purple-800/60 transition">
          📅 {applicant.status === 'interview' ? 'تعديل موعد المقابلة' : 'تحديد مقابلة'}
        </button>
      </>}
    </div>
    {scheduling && <form onSubmit={schedule} className="mt-3 p-4 rounded-xl bg-[#29283A]">
      <FormField id={`interview-${applicant.id}`} label={`موعد مقابلة ${applicant.name}`} type="datetime-local"
        required value={interviewDate} error={error}
        onInvalid={() => setError('اختر تاريخًا ووقتًا صحيحين للمقابلة.')}
        onChange={value => { setInterviewDate(value); setError(''); }}/>
      <p className="text-gray-400 text-xs mt-2">الوقت محلي كما أدخلته؛ تأكد أن الموعد في المستقبل. النسخة الأكاديمية لا تقارنه بساعة الجهاز.</p>
      <div className="flex flex-wrap gap-3 mt-3">
        <button type="submit" disabled={saving} className="btn-primary">{saving ? 'جاري الحفظ...' : 'حفظ الموعد'}</button>
        <button type="button" disabled={saving} onClick={() => { setScheduling(false); setError(''); }}
          className="bg-slate-700 rounded-lg px-4 py-2">إلغاء</button>
      </div>
    </form>}
    {saveError && <Message type="error">{saveError}</Message>}
    <Message>{message}</Message>
  </div>;
}
export default ApplicantActions;
