import { useEffect, useState } from "react";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

export default function ProgressCard() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setStatus(data[0]?.cvStatus || "");
      });
  }, []);

  return (
    <div className="bg-slate-900 rounded-2xl p-4 mb-6">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold">
          جاهزية الملف الأكاديمي
        </h2>

        <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
          {status}
        </span>
      </div>

      <div className="w-full bg-slate-800 rounded-full h-2 mb-4">
        <div className="bg-purple-400 h-2 rounded-full w-full" />
      </div>

      <p className="text-sm text-slate-400 mb-4">
        حالة السيرة الذاتية الحالية
      </p>

      <button className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg">
        معاينة وتحميل PDF
      </button>
    </div>
  );
}