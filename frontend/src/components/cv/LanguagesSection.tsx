import { useEffect, useState } from "react";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

export default function LanguagesSection() {
  const [languages, setLanguages] = useState<string[]>([]);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        setLanguages(data[0]?.languages || []);
      });
  }, []);

  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        اللغات
      </h2>

      <div className="space-y-2">
        {languages.map((language, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-lg p-3"
          >
            {language}
          </div>
        ))}
      </div>
    </div>
  );
}