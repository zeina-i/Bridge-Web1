import { useEffect, useState } from "react";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

export default function ExperienceSection() {
  const [experience, setExperience] = useState("");

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setExperience(data[0]?.experience || "");
      });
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