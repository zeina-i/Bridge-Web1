import { useState } from "react";
import Navbar from "../../components/shared/Navbar";
import Footer from "../../components/shared/Footer";
import CvAnalysis from "../../components/moataz/AICoachComponents/CvAnalysis";
import StrongPoints from "../../components/moataz/AICoachComponents/StrongPoints";
import RecommendationSection from "../../components/moataz/AICoachComponents/RecommendationSection";
import AIChat from "../../components/moataz/AICoachComponents/AIChat";
import { getCvText } from "../../api/profileApi";
import useCvText from "../../hooks/useCvText";
import ButtonWithIcon from "../../components/moataz/ButtonWithIcon";
import { useNavigate } from "react-router";

function AICoach() {
    const cvText = useCvText();
    const navigate = useNavigate();
    const [cvData, setCvData] = useState(() => {
        try { return JSON.parse(localStorage.getItem("cvReport") ?? "null"); }
        catch { return null; }
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const analyze = async () => {
        if (loading) return;
        setLoading(true);
        setError('');
        try {
            const cvText = await getCvText();
            const response = await fetch("http://localhost:5000/api/cv-report", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cvText })
            });
            if (!response.ok) throw new Error('CV analysis failed');
            const data = await response.json();
            setCvData(data);
            localStorage.setItem("cvReport", JSON.stringify(data));
        } catch {
            setError('تعذّر تحليل السيرة. تأكد من اتصالك وتشغيل خدمة التحليل.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar pageName="المستشار الذكي" />
            <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8">
                <div className="max-w-6xl mx-auto flex flex-col gap-6">
                    <button type="button" onClick={analyze} disabled={loading || !cvText}
                        className="w-full sm:w-fit bg-purple-300 text-purple-900 font-bold rounded-lg px-4 py-2 cursor-pointer hover:bg-purple-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? "جاري التحليل..." : "تحليل السيرة الذاتية"}
                    </button>
                    {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
                    {cvData && (
                        <>
                            <CvAnalysis data={cvData.analysis} />
                            <StrongPoints list={cvData.strengths} />
                            <RecommendationSection list={cvData.recommendations} />
                        </>
                    )}
                    <AIChat />
                    <ButtonWithIcon icon="arrow_forward" text="تحديد الهدف المهني" BGcolor="#D8B4FE" color="#581C87" onClick={() => navigate('/career-goal')} />
                </div>
            </main>
            <Footer />
        </>
    );
}
export default AICoach;
