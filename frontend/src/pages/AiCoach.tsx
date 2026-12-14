import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CvAnalysis from "../components/AICoachComponents/CvAnalysis";
import StrongPoints from "../components/AICoachComponents/StrongPoints";
import RecommendationSection from "../components/AICoachComponents/RecommendationSection";
import AIChat from "../components/AICoachComponents/AIChat";

const SAMPLE_CV = "Computer engineering student. Skills: Python, C++, React, Git. Project: a todo app built with React.";

function AICoach() {
    const [cvData, setCvData] = useState(() => JSON.parse(localStorage.getItem("cvReport") ?? "null"));
    const [loading, setLoading] = useState(false);

    const analyze = async () => {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/cv-report", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ cvText: localStorage.getItem("cvText") ?? SAMPLE_CV })
        });
        setLoading(false);
        if (!response.ok) {
            alert("تعذر تحليل السيرة الذاتية");
            return;
        }
        const data = await response.json();
        setCvData(data);
        localStorage.setItem("cvReport", JSON.stringify(data));
    };

    return (
        <>
            <Navbar pageName="المستشار الذكي" />
            <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8">
                <div className="max-w-6xl mx-auto flex flex-col gap-6">
                    <button type="button" onClick={analyze} disabled={loading}
                        className="w-full sm:w-fit bg-purple-300 text-purple-900 font-bold rounded-lg px-4 py-2 cursor-pointer hover:bg-purple-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? "جاري التحليل..." : "تحليل السيرة الذاتية"}
                    </button>
                    {cvData && (
                        <>
                            <CvAnalysis data={cvData.analysis} />
                            <StrongPoints list={cvData.strengths} />
                            <RecommendationSection list={cvData.recommendations} />
                        </>
                    )}
                    <AIChat />
                </div>
            </main>
            <Footer />
        </>
    );
}
export default AICoach;