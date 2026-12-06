import CvAnalysis from "../components/AICoachComponents/CvAnalysis";
import StrongPoints from "../components/AICoachComponents/StrongPoints";
import RecommendationSection from "../components/AICoachComponents/RecommendationSection";
import AIChat from "../components/AICoachComponents/AIChat";

function AICoach() {

    // Temporary example data
    const cvData = {
        analysis: {
            percent: 82,
            icon: "verified",
            header: "سيرة ذاتية واعدة جداً",
            text: "السيرة الذاتية جيدة وتحتوي على مشاريع ومهارات تقنية.",
            stats: [
                { title: "توافق ATS", percentage: 88, color: "#67E8F9" },
                { title: "الصياغة اللغوية", percentage: 90, color: "#D8B4FE" },
                { title: "الكلمات التقنية", percentage: 74, color: "#F9A8D4" },
                { title: "اكتمال المشاريع", percentage: 80, color: "#06B6D4" }
            ]
        },

        strengths: [
            {
                icon: "code",
                header: "مهارات برمجية جيدة",
                text: "وجود خبرة في Python و C++."
            }
        ],

        recommendations: [
            {
                icon: "terminal",
                header: "تطوير المهارات التقنية",
                text: "أضف المزيد من المشاريع العملية.",
                urgency: "أولوية عليا",
                BGcolor: "#D8B4FE",
                color: "#4C1D95",
                buttonIcon: "visibility",
                buttonText: "معاينة التوصية"
            }
        ]
    };

    return (
        <main dir="rtl" className="space-y-6">

            <CvAnalysis data={cvData.analysis} />

            <StrongPoints list={cvData.strengths} />

            <RecommendationSection list={cvData.recommendations} />

            <AIChat />

        </main>
    );
}

export default AICoach;