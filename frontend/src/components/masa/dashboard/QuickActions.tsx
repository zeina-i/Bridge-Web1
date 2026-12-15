import Button from '../../shared/Button';

export default function QuickActions() {
  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-6">
      <h2 className="font-semibold mb-3">
        إجراءات سريعة
      </h2>

      <div className="grid gap-2 text-center sm:grid-cols-3">
        <Button to="/account/edit" text="تعديل الملف" />
        <Button to="/account/cv" text="إنشاء سيرة" />
        <Button to="/account/portfolio" text="معرض الأعمال" />
      </div>
      <h2 className="mb-3 mt-6 font-semibold">التطوير المهني</h2>
      <div className="grid gap-2 text-center sm:grid-cols-3">
        <Button to="/ai-coach" text="المستشار الذكي" />
        <Button to="/career-goal" text="الهدف المهني" />
        <Button to="/skill-analysis" text="تحليل المهارات" />
      </div>
    </div>
  );
}
