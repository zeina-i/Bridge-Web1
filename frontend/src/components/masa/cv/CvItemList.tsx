import type { CvItem } from '../../../pages/masa/CVBuilder';

interface CvItemListProps {
  items: CvItem[];
  emptyText: string;
  onRemove: (id: string) => void;
}

function CvItemList({ items, emptyText, onRemove }: CvItemListProps) {
  if (!items.length) {
    return <p className="rounded-xl border border-dashed border-slate-700 p-3 text-center text-xs text-slate-400">{emptyText}</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map(item => (
        <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/70 px-4 py-3">
          <div className="min-w-0 wrap-anywhere">
            <p className="font-semibold text-white">{item.title}</p>
            {item.subtitle && <p className="text-xs text-cyan-300">{item.subtitle}</p>}
            {item.details && <p className="mt-0.5 text-xs text-slate-400">{item.details}</p>}
          </div>
          <button type="button" onClick={() => onRemove(item.id)} aria-label={`حذف ${item.title}`} className="shrink-0 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20">
            حذف
          </button>
        </li>
      ))}
    </ul>
  );
}

export default CvItemList;
