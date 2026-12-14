interface StatItem {
  label: string;
  value: number | string;
  color?: string;
  icon?: string;
  onClick?: () => void;
}

function StatCards({ items }: { items: StatItem[] }) {
  const cards = [];
  for (const item of items) {
      const content = <>
        {item.icon && <span className="block text-xl mb-2" aria-hidden="true">{item.icon}</span>}
        <span className={`text-2xl sm:text-3xl font-bold ${item.color || 'text-purple-400'}`}>{item.value}</span>
        <span className="block text-gray-300 text-sm mt-2">{item.label}</span>
      </>;
      const classes = 'bg-slate-800 p-4 rounded-xl border border-[#353448] text-center';
      cards[cards.length] = item.onClick
        ? <button type="button" key={item.label} className={`${classes} hover:border-purple-400`} onClick={item.onClick}>{content}</button>
        : <div key={item.label} className={classes}>{content}</div>;
  }
  return <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">{cards}</div>;
}
export default StatCards;
