export default function ProfileHeader() {
  return (
    <div className="bg-slate-900 rounded-xl p-6 mb-6 text-center">
      <div className="w-20 h-20 bg-cyan-600 rounded-full mx-auto mb-4"></div>

      <h2 className="text-xl font-bold">
        سارة محمود
      </h2>

      <p className="text-slate-400">
        مطورة واجهات أمامية
      </p>

      <p className="text-sm text-slate-500 mt-1">
        رام الله • متاحة للعمل عن بُعد
      </p>

      <div className="mt-3 text-yellow-400 font-semibold">
        ★ 4.9
      </div>
    </div>
  );
}