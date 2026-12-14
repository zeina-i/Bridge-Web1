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
    cards[cards.length] = <div key={activity.id} className="bg-slate-800 p-4 rounded-xl mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-gray-300"><span className="text-green-400" aria-hidden="true">● </span>{activity.text}</p>
          <span className="text-gray-400 text-xs">{formatDate(activity.createdAt, true)}</span>
        </div>
        <Link to="/applicants" className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg"
          onClick={() => onSelect({ jobId: activity.jobId, applicantId: activity.applicantId })}>
          {activity.type === 'job' ? 'عرض الوظيفة' : 'عرض الطلب'}
        </Link>
      </div>;
  }
  if (cards.length === 0) {
    cards[cards.length] = <p key="empty" className="text-gray-400">لا توجد نشاطات حتى الآن.</p>;
  }
  return (
    <section id="activities">
      <h2 className="text-lg font-bold mt-5 mb-4 flex items-center gap-2">
        <span className="bg-purple-500 text-white p-2 rounded-lg">🕒</span>
        آخر النشاطات
      </h2>
      {cards}
    </section>
  );
}
export default Activity;
