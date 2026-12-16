import { useEffect, useState } from "react";
import Button from "../../components/shared/Button";
import ProfileNav from "../../components/masa/dashboard/ProfileNav";
import ProgressCard from "../../components/masa/cv/ProgressCard";
import EducationSection from "../../components/masa/cv/EducationSection";
import ExperienceSection from "../../components/masa/cv/ExperienceSection";
import ProjectsSection from "../../components/masa/cv/ProjectsSection";
import CertificatesSection from "../../components/masa/cv/CertificatesSection";
import LanguagesSection from "../../components/masa/cv/LanguagesSection";
import { getCvStorageKey } from "../../utils/cvStorage";

export interface CvItem {
  id: string;
  title: string;
  subtitle?: string;
  details?: string;
}

export interface CvData {
  education: CvItem[];
  experience: CvItem[];
  projects: CvItem[];
  certificates: CvItem[];
  languages: CvItem[];
}

const initialCvData: CvData = {
  education: [],
  experience: [],
  projects: [],
  certificates: [],
  languages: [],
};

function CVBuilder() {
  const storageKey = getCvStorageKey();
  const [cvData, setCvData] = useState<CvData>(() => {
    try {
      const saved = storageKey ? localStorage.getItem(storageKey) : null;
      return saved ? (JSON.parse(saved) as CvData) : initialCvData;
    } catch {
      return initialCvData;
    }
  });

  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(cvData));
    } catch {
      // تجاهل أخطاء التخزين المحلي إن وجدت
    }
  }, [cvData, storageKey]);

  const addItem = (section: keyof CvData, item: Omit<CvItem, "id">) => {
    const newItem: CvItem = {
      id: crypto.randomUUID(),
      ...item,
    };
    setCvData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  const removeItem = (section: keyof CvData, id: string) => {
    setCvData((prev) => ({
      ...prev,
      [section]: prev[section].filter((entry) => entry.id !== id),
    }));
  };

  const sectionsList = [
    cvData.education.length > 0,
    cvData.experience.length > 0,
    cvData.projects.length > 0,
    cvData.certificates.length > 0,
    cvData.languages.length > 0,
  ];
  const completedCount = sectionsList.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / sectionsList.length) * 100);

  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 space-y-6 p-4 text-white"
      dir="rtl"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold">CV Builder</h1>
        <p className="text-slate-400">
          أنشئ وحدث سيرتك الذاتية الأكاديمية والمهنية
        </p>
      </header>

      <ProfileNav />
      <div className="mb-5 flex flex-wrap gap-2">
        <Button to="/ai-coach" text="تحليل سيرتي بالذكاء الاصطناعي" />
        <Button to="/career-goal" text="اختيار الهدف المهني" />
      </div>

      <ProgressCard
        progress={progressPercentage}
        completedSections={completedCount}
        totalSections={sectionsList.length}
        cvData={cvData}
      />

      <EducationSection
        items={cvData.education}
        onAdd={(item) => addItem("education", item)}
        onRemove={(id) => removeItem("education", id)}
      />

      <ExperienceSection
        items={cvData.experience}
        onAdd={(item) => addItem("experience", item)}
        onRemove={(id) => removeItem("experience", id)}
      />

      <ProjectsSection
        items={cvData.projects}
        onAdd={(item) => addItem("projects", item)}
        onRemove={(id) => removeItem("projects", id)}
      />

      <CertificatesSection
        items={cvData.certificates}
        onAdd={(item) => addItem("certificates", item)}
        onRemove={(id) => removeItem("certificates", id)}
      />

      <LanguagesSection
        items={cvData.languages}
        onAdd={(item) => addItem("languages", item)}
        onRemove={(id) => removeItem("languages", id)}
      />
    </main>
  );
}

export default CVBuilder;
