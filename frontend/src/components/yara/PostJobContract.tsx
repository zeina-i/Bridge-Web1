
import FormField from "./FormField";
import { contractTypes } from "../../utils/validation";
import type { JobSectionProps } from '../../types';

const icons = ['💼', '⏰', '🎓', '📄'];
const descriptions = ['عمل بدوام كامل', 'ساعات عمل محددة', 'فرصة للتعلم والتدريب', 'عمل حسب الاتفاق'];

function PostJobContract({ job, errors, onChange }: JobSectionProps) {
  const options = [];
  for (let index = 0; index < contractTypes.length; index++) {
    const type = contractTypes[index];
    options[options.length] = <label key={type}
      className={`bg-[#29283A] border rounded-xl p-4 transition cursor-pointer ${job.contractType === type ? 'border-cyan-300 ring-1 ring-cyan-300' : 'border-purple-400/40 hover:border-purple-400'}`}>
      <input type="radio" name="contractType" value={type} checked={job.contractType === type}
        onChange={() => onChange('contractType', type)} required className="accent-purple-500"/>
      <span className="block text-2xl mb-2" aria-hidden="true">{icons[index]}</span>
      <span className="block text-white font-bold">{type}</span>
      <span className="block text-gray-400 text-xs mt-1">{descriptions[index]}</span>
    </label>;
  }

  return (
    <section className="mt-5">

      <div className="bg-slate-800 rounded-xl p-5 text-right">

        <div className="flex items-center gap-3 mb-5 border-b border-gray-700 pb-4">

          <div className="bg-[#29283A] text-cyan-300 p-3 rounded-xl text-2xl">
            📋
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              تفاصيل التعاقد
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              حدد نوع العمل وتفاصيل الراتب والموقع
            </p>
          </div>

        </div>

        <fieldset id="contractType" tabIndex={-1} aria-describedby={errors.contractType ? 'contract-error' : undefined}>
          <legend className="text-cyan-300 font-semibold mb-3">نوع التعاقد</legend>
          <div className="grid grid-cols-2 gap-4">
            {options}
          </div>
          {errors.contractType && <p id="contract-error" className="text-red-300 text-sm mt-2">{errors.contractType}</p>}
        </fieldset>
        <p className="text-cyan-300 mt-4">نوع التعاقد: {job.contractType || 'لم يتم الاختيار'}</p>
        <FormField id="location" label="مكان العمل والمدينة" type="text" required maxLength={150}
          placeholder="مثال: نابلس - رفيديا" value={job.location} error={errors.location}
          onChange={value => onChange('location', value)}/>
        <FormField id="salary" label="الراتب أو المكافأة الشهرية" type="text" required maxLength={40}
          placeholder="مثال: 4000 - 7000" value={job.salary} error={errors.salary}
          onChange={value => onChange('salary', value)}/>

      </div>

    </section>
  );
}

export default PostJobContract;
