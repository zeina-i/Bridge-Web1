import ProgressCard from "../../components/masa/cv/ProgressCard";
import EducationSection from "../../components/masa/cv/EducationSection";
import ExperienceSection from "../../components/masa/cv/ExperienceSection";
import ProjectsSection from "../../components/masa/cv/ProjectsSection";
import CertificatesSection from "../../components/masa/cv/CertificatesSection";
import LanguagesSection from "../../components/masa/cv/LanguagesSection";
import Button from "../../components/shared/Button";
import ProfileNav from "../../components/masa/dashboard/ProfileNav";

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
      <div className="mb-5 flex flex-wrap gap-2">
        <Button to="/ai-coach" text="تحليل سيرتي بالذكاء الاصطناعي" />
        <Button to="/career-goal" text="اختيار الهدف المهني" />
      </div>

      <ProgressCard />

      <EducationSection />

      <ExperienceSection />

      <ProjectsSection />

      <CertificatesSection />

      <LanguagesSection />
      <ProfileNav />

    </main>
  );
}

export default CVBuilder;
