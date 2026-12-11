

type CompanyInfoProps = {
  companyName: string;
  registerNumber: string;
};

function CompanyInfo({ companyName, registerNumber }: CompanyInfoProps) {
  return (
    <section>
      <div className="bg-slate-800 rounded-xl p-5 text-right">

        <h2 className="text-lg font-bold">معلومات الشركة</h2>

        <h3 className="text-xl font-bold mt-3">{companyName}</h3>

        <span className="text-green-400 text-sm">
          ✓ شركة موثّقة
        </span>

        <p className="text-gray-300 mt-3">
          أهلاً بك في لوحة تحكم شركتك، يمكنك إدارة الوظائف ومتابعة طلبات التوظيف من هنا
        </p>

        <p className="text-green-400 text-sm mt-2">
          رقم السجل: {registerNumber}
        </p>

        <button className="bg-purple-500 text-white p-3 rounded-lg mt-4">
          + نشر وظيفة
        </button>

        <div className="addJob bg-slate-800 p-5 rounded-xl">
          معلومات الوظيفة
        </div>

      </div>
    </section>
  );
}

export default CompanyInfo;