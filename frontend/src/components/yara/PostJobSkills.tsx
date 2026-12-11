
import { useState } from "react";

function PostJobSkills() {

  const [skills, setSkills] = useState(["HTML", "CSS"]);
  const [newSkill, setNewSkill] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setNewSkill(event.target.value);
  }

  function addSkill() {
    setSkills(previous => [...previous, newSkill]);
    setNewSkill("");
  }

  return (
    <section>

      <div className="bg-slate-800 rounded-xl p-5 mt-5 text-right">

        <h4 className="flex items-center gap-2 text-cyan-300 font-semibold text-lg mb-4">
          <span className="text-purple-400">☷</span>
          المهارات والوسوم التقنية
        </h4>

        <div className="mt-5">

          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            المهارات المطلوبة
          </label>

          <input
            type="text"
            placeholder="مثال: HTML - CSS - JavaScript"
            value={newSkill}
            onChange={handleChange}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

          <button
            onClick={addSkill}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg px-5 py-2 mt-3 transition"
          >
            + إضافة مهارة
          </button>

          <p className="text-white mt-3">
            {skills.join(", ")}
          </p>

        </div>

      </div>

    </section>
  );
}

export default PostJobSkills;
