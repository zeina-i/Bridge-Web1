import ProgressCard from "../components/cv/ProgressCard";
import EducationSection from "../components/cv/EducationSection";
import ExperienceSection from "../components/cv/ExperienceSection";
import ProjectsSection from "../components/cv/ProjectsSection";
import CertificatesSection from "../components/cv/CertificatesSection";
import LanguagesSection from "../components/cv/LanguagesSection";
import BottomNav from "../components/dashboard/BottomNav";

function CVBuilder() {
  return (
    <div
      className="min-h-screen bg-slate-950 text-white p-4 pb-24"
      dir="rtl"
    >
      <header className="mb-6">
        <h1 className="text-2xl font-bold">
          CV Builder
        </h1>

        <p className="text-slate-400">
          أنشئ وحدث سيرتك الذاتية الأكاديمية والمهنية
        </p>
      </header>

      <ProgressCard />

      <EducationSection />

      <ExperienceSection />

      <ProjectsSection />

      <CertificatesSection />

      <LanguagesSection />

      <BottomNav activePage="cvbuilder" />
    </div>
  );
}

export default CVBuilder;