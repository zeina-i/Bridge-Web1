import { useState, type ChangeEvent, type FormEvent } from "react";

interface StatItem {
  value: string;
  label: string;
  colorClass: string;
}

interface FeatureItem {
  title: string;
  description: string;
  accentClass: string;
}

const stats: StatItem[] = [
  { value: "1,000+", label: "فرصة وتدريب", colorClass: "text-cyan-400" },
  { value: "500+", label: "شركة وورشة", colorClass: "text-purple-300" },
  { value: "95%", label: "نسبة التوظيف", colorClass: "text-pink-300" },
];

const features: FeatureItem[] = [
  {
    title: "مسارات مهنية وأكاديمية",
    description:
      "ربط مباشر بين الجامعات والتدريب المهني وأصحاب الحرف دون تعقيد.",
    accentClass: "text-purple-300",
  },
  {
    title: "شركات معتمدة وموثوقة",
    description:
      "فرص عمل وتدريب مع الشركات والمؤسسات المعتمدة دون وسطاء لضمان المصداقية.",
    accentClass: "text-cyan-400",
  },
  {
    title: "تطوير المهارات والتدريب",
    description:
      "أدوات عملية تساعدك لبناء سيرة ذاتية قوية ومطابقة لمتطلبات سوق العمل.",
    accentClass: "text-pink-300",
  },
];

function LandingPage() {
  const [searchText, setSearchText] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>): void {
    setSearchText(event.target.value);
  }

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setMessage(
      searchText ? `بحث عن: ${searchText}` : "الرجاء إدخال كلمة للبحث"
    );
  }

  function handleActionClick(actionName: string): void {
    setMessage(actionName);
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#070717] text-white flex flex-col">
      <header className="flex items-center justify-between px-4 py-3 border-b border-[#1A1A34] bg-[#13172D]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-base text-purple-300">جسر</span>
          <span className="text-gray-500">|</span>
          <span className="text-sm text-gray-300">Bridge</span>
        </div>

        <button
          type="button"
          onClick={() => handleActionClick("تم الضغط على: دخول")}
          className="px-4 py-1.5 rounded-lg bg-purple-300 text-[#070717] text-sm font-bold hover:bg-purple-400 transition"
        >
          دخول
        </button>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-10 space-y-8">
        <section className="text-center space-y-3">
          <span className="inline-block px-3 py-1 rounded-full text-xs bg-[#1A1A34] text-purple-300 border border-purple-300/30">
            منصة جسر • Bridge
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            منصة جسر لربط الكفاءات والمهنيين بفرص العمل والتدريب
          </h1>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto leading-relaxed">
            منصة تجمع الباحثين عن عمل، أصحاب المهارات والحرف، والشركات
            والمؤسسات في مكان واحد لتسهيل التوظيف وبناء السيرة الذاتية
            واستكشاف الفرص المناسبة.
          </p>
        </section>

        <section className="bg-[#13172D] border border-[#1A1A34] rounded-2xl p-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={searchText}
              onChange={handleSearchChange}
              placeholder="ابحث عن وظيفة، مهارة، شركة أو تخصص..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#070717] border border-[#1A1A34] text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-300"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-purple-300 text-[#070717] text-sm font-bold hover:bg-purple-400 transition"
            >
              بحث
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleActionClick("تم الضغط على: تصفح الوظائف")}
              className="px-5 py-2 rounded-xl bg-purple-300 text-[#070717] text-sm font-bold hover:bg-purple-400 transition"
            >
              تصفح الوظائف
            </button>
            <button
              type="button"
              onClick={() => handleActionClick("تم الضغط على: استكشف الفئات")}
              className="px-5 py-2 rounded-xl bg-[#1A1A34] border border-pink-300/40 text-pink-200 text-sm font-medium hover:bg-pink-300 hover:text-[#070717] transition"
            >
              استكشف الفئات
            </button>
          </div>

          {message && (
            <p className="text-center text-sm text-cyan-400 bg-[#070717] border border-[#1A1A34] rounded-xl py-2 px-3">
              {message}
            </p>
          )}
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gradient-to-r from-[#1A1A34] to-[#13172D] border border-[#1A1A34] rounded-2xl p-5 text-center">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-[#13172D] rounded-xl p-4 border border-[#1A1A34]"
            >
              <div className={`text-2xl font-bold ${item.colorClass}`}>
                {item.value}
              </div>
              <div className="text-xs text-gray-300 mt-1">{item.label}</div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#13172D] border border-[#1A1A34] rounded-2xl p-5 space-y-2"
            >
              <h2 className={`text-base font-bold ${feature.accentClass}`}>
                {feature.title}
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-[#1A1A34] bg-[#13172D] mt-10">
        <div className="max-w-4xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-right">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-base text-purple-300">جسر</span>
              <span className="text-gray-500">|</span>
              <span className="text-sm text-gray-300">Bridge</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              منصة تربط الباحثين عن عمل وأصحاب المهارات بأصحاب الفرص المهنية
              والشركات المعتمدة بسهولة وموثوقية.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-purple-300">تواصل معنا</h3>
            <p className="text-xs text-gray-300">
              هل تحتاج إلى مساعدة؟{" "}
              <button
                type="button"
                onClick={() => handleActionClick("تواصل مع فريق جسر")}
                className="text-purple-300 underline hover:text-cyan-400 transition"
              >
                تواصل مع فريق جسر
              </button>
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-gray-300">
              <button
                type="button"
                onClick={() => handleActionClick("عن المنصة")}
                className="hover:text-purple-300 transition"
              >
                عن المنصة
              </button>
              <button
                type="button"
                onClick={() => handleActionClick("الشروط والأحكام")}
                className="hover:text-purple-300 transition"
              >
                الشروط والأحكام
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1A1A34] py-3 px-4 text-center text-xs text-gray-400">
          © 2026 جسر. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;