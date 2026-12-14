import ProgressCard from "../components/cv/ProgressCard";
import EducationSection from "../components/cv/EducationSection";
import ExperienceSection from "../components/cv/ExperienceSection";
import ProjectsSection from "../components/cv/ProjectsSection";
import CertificatesSection from "../components/cv/CertificatesSection";
import LanguagesSection from "../components/cv/LanguagesSection";

function CVBuilder() {
  return (
    <main
      className="mx-auto w-full max-w-3xl flex-1 p-4 text-white"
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

    </main>
  );
}

export default CVBuilder;
