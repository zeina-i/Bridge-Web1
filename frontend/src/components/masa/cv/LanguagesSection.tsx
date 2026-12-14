import { useEffect, useState } from "react";

import { getCurrentProfile } from '../../../api/profileApi';

export default function LanguagesSection() {
  const [languages, setLanguages] = useState<string[]>([]);

  useEffect(() => {
    getCurrentProfile<{ languages?: string[] }>()
      .then((data) => {
        setLanguages(data.languages || []);
      }).catch(console.error);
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
