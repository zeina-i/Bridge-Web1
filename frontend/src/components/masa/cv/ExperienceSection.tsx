import { useEffect, useState } from "react";

import { getCurrentProfile } from '../../../api/profileApi';

export default function ExperienceSection() {
  const [experience, setExperience] = useState("");

  useEffect(() => {
    getCurrentProfile<{ experience?: string }>()
      .then((data) => {
        setExperience(data.experience || "");
      }).catch(console.error);
  }, []);

  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        الخبرات والتدريب
      </h2>

      <div className="bg-slate-800 rounded-lg p-4">
        <p className="text-slate-300">
          {experience}
        </p>
      </div>
    </div>
  );
}
