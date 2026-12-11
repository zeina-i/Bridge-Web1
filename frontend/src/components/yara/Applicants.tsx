

type ApplicantsProps = {
  name: string;
  job: string;
  match: number;
  time: string;
};

function Applicants({ name, job, match, time }: ApplicantsProps) {
  return (
    <section>
<h2 className="text-lg font-bold mt-5 text-right text-white">
    أحدث الطلبات التقديم الواردة
</h2>

      <div className="bg-slate-800 p-3 rounded-xl mt-3">

        <div className="flex justify-between items-start">

          <div>
            <p className="text-gray-400 text-sm">
              {name}
            </p>

            <h3 className="text-lg font-bold mt-2">
              {job}
            </h3>

            <div className="flex items-center gap-2 mt-2">
              <span className="bg-purple-500 text-white p-2 rounded-lg">
                ⚡
              </span>

              <p className="text-gray-400 text-sm">
                ملاءمة المهارات {match}%
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between">
            <span className="bg-slate-700 text-cyan-400 text-xs px-3 py-2 rounded-lg">
              {time}
            </span>

            <div className="flex gap-2 mt-4">
              <button className="bg-cyan-500 text-white px-3 py-1 rounded-lg text-sm">
                فحص الملف
              </button>

              <button className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm">
                قبول مبدئي
              </button>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}

export default Applicants;
