import { useEffect, useState } from "react";

const PROFILE_API_URL =
  "https://6b1fc6501cafc5cf6f041fa1.mockapi.io/profile";

type Certificate = { name: string };

export default function CertificatesSection() {
  const [certificate, setCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    fetch(PROFILE_API_URL)
      .then((res) => res.json())
      .then((data: { certificates?: Certificate[] }[]) => {
        setCertificate(data[0]?.certificates?.[0] ?? null);
      });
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
