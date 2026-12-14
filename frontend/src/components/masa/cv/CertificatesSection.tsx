import { useEffect, useState } from "react";

import { getCurrentProfile } from '../../../api/profileApi';

type Certificate = { name: string };

export default function CertificatesSection() {
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    getCurrentProfile<{ certificates?: Certificate[] }>()
      .then((data) => {
        setCertificate(data.certificates?.[0] ?? null);
      }).catch(console.error);
  }, []);

  if (!certificate) return null;

  return (
    <div className="bg-slate-900 rounded-xl p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3">
        الشهادات الاحترافية
      </h2>

      <div className="bg-slate-800 rounded-lg p-4">
        <h3 className="font-bold">
          {certificate.name}
        </h3>
      </div>
    </div>
  );
}
