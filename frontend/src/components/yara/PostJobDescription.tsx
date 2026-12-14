
import FormField from "./FormField";

interface PostJobDescriptionProps {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function PostJobDescription({ value, error, onChange }: PostJobDescriptionProps) {

  return (
    <section>
      <div className="bg-slate-800 rounded-xl p-5 mt-5 text-right">

        <h4 className="flex items-center gap-2 text-cyan-300 font-semibold text-lg mb-4">
          <span className="text-purple-400">☷</span>
          الوصف الوظيفي والمسؤوليات
        </h4>

        <FormField id="description" label="المهام وبيئة العمل والأهداف المتوقعة" multiline rows={5}
          required maxLength={5000} value={value} error={error} onChange={onChange}
          placeholder="وضح ماذا سيفعل المرشح يوميًا والمشاريع التي سيعمل عليها خلال العمل أو التدريب."/>

      </div>


    </section>
  );
}

export default PostJobDescription;
