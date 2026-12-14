import { useEffect, useState } from "react";

import { getCurrentProfile } from '../../../api/profileApi';

type Education = { degree: string };

export default function EducationSection() {
  const [education, setEducation] = useState<Education | null>(null);

  useEffect(() => {
    getCurrentProfile<{ education?: Education[] }>()
      .then((data) => {
        setEducation(data.education?.[0] ?? null);
      }).catch(console.error);
  }, []);

  if (!education) return null;

  return (
    <div className="bg-slate-900 rounded-2xl p-4 mb-6">
      <h2 className="text-xl font-bold mb-4">
        التعليم الأكاديمي
      </h2>

      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="font-bold text-lg">
          {education.degree}
        </h3>
      </div>
    </div>
  );
}
