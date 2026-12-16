import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/format';
import type { Activity as ActivityData, Selection } from '../../types';
interface ActivityProps {
  activities: ActivityData[];
  onSelect: (selection: Selection) => void;
}

function Activity({ activities, onSelect }: ActivityProps) {
  const cards = [];
  for (let index = 0; index < activities.length && index < 8; index++) {
    const activity = activities[index];
    cards[cards.length] = <div key={activity.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900 p-3">
        <div>
          <p className="text-gray-300"><span className="text-green-400" aria-hidden="true">● </span>{activity.text}</p>
          <span className="text-gray-400 text-xs">{formatDate(activity.createdAt, true)}</span>
        </div>
        <Link to="/applicants" className="text-sm text-[#d7baff] hover:underline"
          onClick={() => onSelect({ jobId: activity.jobId, applicantId: activity.applicantId })}>
          {activity.type === 'job' ? 'عرض الوظيفة' : 'عرض الطلب'}
        </Link>
      </div>;
  }
  if (cards.length === 0) {
    cards[cards.length] = <p key="empty" className="rounded-xl bg-[#141320] px-3 py-4 text-sm text-[#ccc3d3]">لا توجد نشاطات حتى الآن.</p>;
  }
  return (
    <section className="min-w-0 space-y-3 rounded-2xl border border-slate-700/60 bg-slate-800 p-4">
      <h2 className="text-base font-bold">آخر النشاطات</h2>
      {cards}
    </section>
  );
}
export default Activity;
