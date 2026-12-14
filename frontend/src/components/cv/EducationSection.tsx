import { useEffect, useState } from "react";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

type Education = { degree: string };

export default function EducationSection() {
  const [education, setEducation] = useState<Education | null>(null);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data: { education?: Education[] }[]) => {
        setEducation(data[0]?.education?.[0] ?? null);
      });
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
