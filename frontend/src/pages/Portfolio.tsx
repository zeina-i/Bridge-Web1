import ProfileNav from "../components/dashboard/ProfileNav";

function Portfolio() {
  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 p-4 pb-24 text-white"
      dir="rtl"
    >
      <h1 className="text-2xl font-bold mb-2">معرض الأعمال</h1>

      <p className="mt-2 text-sm text-[#ccc3d3]">
        لا توجد مشاريع لعرضها حاليًا.
      </p>

      <ProfileNav />
    </main>
  );
}

export default Portfolio;