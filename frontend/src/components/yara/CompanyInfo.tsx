import { Link } from 'react-router-dom';
import type { Company } from '../../types';

interface CompanyInfoProps {
  company: Company;
}

function CompanyInfo({ company }: CompanyInfoProps) {
  return (
    <section id="company" aria-label="معلومات الشركة">
      <div className="bg-slate-800 rounded-xl p-5 text-right">
        <h2 className="text-lg font-bold">معلومات الشركة</h2>
        <h3 className="text-xl font-bold mt-3">{company.name}</h3>
        <span className="text-green-400 text-sm">بيانات المنشأة</span>
        <p className="text-gray-300 mt-3">
          {company.description || 'أهلًا بك في لوحة تحكم شركتك، يمكنك إدارة الوظائف ومتابعة طلبات التوظيف من هنا.'}
        </p>
        <p className="text-green-400 text-sm mt-2">رقم السجل: {company.registerNumber}</p>
        <Link to="/post-job" className="inline-block bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-lg mt-4">
          + نشر وظيفة
        </Link>
      </div>
    </section>
  );
}

export default CompanyInfo;