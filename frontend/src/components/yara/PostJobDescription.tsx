
import { useState } from "react";

function PostJobDescription() {

  const [description, setDescription] = useState("");
  const [savedDescription, setSavedDescription] = useState("");

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setDescription(event.target.value);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      setSavedDescription(description);
      setDescription("");
    }
  }

  return (
    <section>
      <div className="bg-slate-800 rounded-xl p-5 mt-5 text-right">

        <h4 className="flex items-center gap-2 text-cyan-300 font-semibold text-lg mb-4">
          <span className="text-purple-400">☷</span>
          الوصف الوظيفي والمسؤوليات
        </h4>

        <div className="mt-5">
          <label className="block text-cyan-300 text-sm font-semibold mb-2">
            المهام -بيئة -والاهداف المتوقعه
          </label>

          <input
            type="text"
            placeholder="مثال:وضح باختصار ماذا سيفعل المرشح يوميا وما هي المشاريع الرئيسية التي سيعمل عليها خلال فترة العنل او التدريب "
            value={description}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            className="w-full bg-[#1E1E2E] border border-gray-600 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400 text-right"
          />
        </div>

      </div>

      <p className="text-white mt-3 text-right">
        {savedDescription}
      </p>

    </section>
  );
}

export default PostJobDescription;
