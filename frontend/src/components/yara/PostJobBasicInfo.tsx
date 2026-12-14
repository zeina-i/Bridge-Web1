import FormField from "./FormField";
import type { JobSectionProps } from '../../types';

function PostJobBasicInfo({ job, errors, onChange }: JobSectionProps) {

  return (
    <section className="mt-3">

      <div className="bg-slate-800 rounded-xl p-5 text-right">

        <div className="bg-[#29283A] border-r-4 border-cyan-400 rounded-lg p-4 mb-5">

          <h3 className="text-lg font-bold text-white">
            ✦ المعلومات الأساسية
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            أدخل المعلومات الرئيسية للوظيفة أو التدريب
          </p>

        </div>

        <FormField id="specialty" label="التصنيف والمجال الأكاديمي" type="text" required maxLength={100}
          placeholder="مثال: تكنولوجيا المعلومات" value={job.specialty} error={errors.specialty}
          onChange={value => onChange('specialty', value)}/>
        <FormField id="title" label="مسمى الوظيفة أو التدريب" type="text" required maxLength={100}
          placeholder="مثال: Frontend Developer" value={job.title} error={errors.title}
          onChange={value => onChange('title', value)}/>

      </div>

    </section>
  );
}

export default PostJobBasicInfo;
