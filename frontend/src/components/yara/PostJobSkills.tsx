
import { useState } from "react";
import { toUpper } from "../../utils/format";

interface PostJobSkillsProps {
  skills: string[];
  error?: string;
  onChange: (skills: string[]) => void;
}

function PostJobSkills({ skills, error, onChange }: PostJobSkillsProps) {

  const [newSkill, setNewSkill] = useState("");
  const [skillError, setSkillError] = useState('');

  function addSkill() {
    const value = newSkill.trim();
    if (!value) return setSkillError('أدخل اسم المهارة أولًا.');
    let exists = false;
    for (const skill of skills) {
      if (toUpper(skill) === toUpper(value)) exists = true;
    }
    if (exists) return setSkillError('هذه المهارة مضافة بالفعل.');
    if (value.length > 40) return setSkillError('اسم المهارة لا يتجاوز 40 حرفًا.');
    if (skills.length >= 20) return setSkillError('يمكن إضافة 20 مهارة كحد أقصى.');
    onChange([...skills, value]);
    setNewSkill("");
    setSkillError('');
  }

  const tags = [];
  for (const skill of skills) {
    tags[tags.length] = <li key={skill} className="bg-purple-900/40 text-purple-200 px-3 py-2 rounded-lg flex gap-3 items-center">
      <span dir="auto">{skill}</span>
      <button type="button" aria-label={`حذف ${skill}`}
        onClick={() => { onChange(skills.filter(item => item !== skill)); setSkillError(''); }}
        className="text-xl hover:text-white">×</button>
    </li>;
  }
  return (
    <section>

      <div className="bg-slate-800 rounded-xl p-5 mt-5 text-right">

        <h4 className="flex items-center gap-2 text-cyan-300 font-semibold text-lg mb-4">
          <span className="text-purple-400">☷</span>
          المهارات والوسوم التقنية
        </h4>

        <div className="mt-5">

          <label htmlFor="skills" className="block text-cyan-300 text-sm font-semibold mb-2">
            المهارات المطلوبة
          </label>

          <input
            id="skills"
            type="text"
            maxLength={40}
            placeholder="مثال: HTML - CSS - JavaScript"
            value={newSkill}
            onChange={event => { setNewSkill(event.target.value); setSkillError(''); }}
            onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); addSkill(); } }}
            aria-invalid={skillError || error ? true : false}
            aria-describedby={skillError || error ? 'skills-error' : undefined}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={addSkill}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg px-5 py-2 mt-3 transition"
          >
            + إضافة مهارة
          </button>

          {(skillError || error) && <p id="skills-error" role="alert" className="text-red-300 text-sm mt-2">{skillError || error}</p>}
          <ul className="flex flex-wrap gap-2 mt-3" aria-label="المهارات المضافة">
            {tags}
          </ul>

        </div>

      </div>

    </section>
  );
}

export default PostJobSkills;
