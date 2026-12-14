import { useState, type ComponentProps } from "react"
import { useNavigate } from "react-router"
import useFetch from "../../hooks/useFetch"
import Footer from "../../components/shared/Footer"
import AvailableJobs from "../../components/moataz/TargetCareerComponents/AvailableJobs"
import type { JobCardInfo } from "../../components/moataz/TargetCareerComponents/JobCard"
import LocationPref from "../../components/moataz/TargetCareerComponents/AllPrefrences/LocationPref"
import TypePref from "../../components/moataz/TargetCareerComponents/AllPrefrences/TypePref"
import CityPref from "../../components/moataz/TargetCareerComponents/AllPrefrences/CityPref"
import TimePref from "../../components/moataz/TargetCareerComponents/AllPrefrences/TimePref"
import { getCvText } from "../../api/profileApi"
import useCvText from "../../hooks/useCvText"

const MOCK_API = "https://6b1a54fd9db001fe3a895252.mockapi.io"
const AI_API = "http://localhost:5000/api/skill-gap"

const TargetCareer = () => {
    const savedCvText = useCvText()
    const { data: jobs, error: jobsError } = useFetch<JobCardInfo[]>(`${MOCK_API}/jobs`)
    const [SelectedJob, SetSelectedJob] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit: ComponentProps<"form">["onSubmit"] = async event => {
        event.preventDefault()

        const preferences = Object.fromEntries(new FormData(event.currentTarget))
        delete preferences.job

        if (loading) return
        setLoading(true)
        try {
            const cvText = await getCvText()
            const response = await fetch(AI_API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ cvText, job: SelectedJob, preferences })
            })
            if (!response.ok) throw new Error(await response.text())
            const plan = await response.json()

            const saved = await fetch(`${MOCK_API}/Plan`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    job: SelectedJob,
                    preferences,
                    match: plan.match,
                    skills: plan.skills.map((s: { title: string, percentage: number, color: string }) =>
                        ({ title: s.title, percentage: s.percentage, color: s.color })),
                    steps: plan.steps.map((step: { title: string, weeks: number, tasks: string[] }) => ({
                        ...step,
                        tasks: step.tasks.map(title => ({ title, done: false }))
                    }))
                })
            })
            if (!saved.ok) throw new Error(await saved.text())
            const { id } = await saved.json()
            localStorage.setItem("planId", id)

            navigate("/skill-analysis")
        } catch (error) {
            console.error(error)
            alert("تعذر إنشاء الخطة، حاول مرة أخرى")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8">
                <form onSubmit={handleSubmit} className="max-w-5xl mx-auto flex flex-col gap-10">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                         حدد هدفك المهني
                    </h1>
                    <p className="text-gray-500 text-sm sm:text-base">
                         اختر الوظيفة التي تطمح للعمل بها وحدد تفضيلاتك المهنية
                         لنتمكن من إعداد خطة تطوير تناسب أهدافك واحتياجاتك.
                    </p>
                    <AvailableJobs list={jobs ?? []} selectedJob={SelectedJob} onSelectJob={SetSelectedJob} />
                    {jobsError && <p role="alert" className="text-sm text-red-300">{jobsError}</p>}

                    <section className="flex flex-col gap-4">
                        <h3 className="flex items-center gap-2 font-bold text-white">
                            <span className="material-symbols-outlined text-cyan-300">tune</span>
                            تفضيلات بيئة العمل والتدريب
                        </h3>
                        <LocationPref />
                        <TypePref />
                        <CityPref />
                        <TimePref />
                    </section>

                    <button type="submit" disabled={loading || !savedCvText} className="bg-purple-300 text-purple-900 font-bold rounded-lg p-3 cursor-pointer hover:bg-purple-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? "جاري التحليل..." : "حفظ"}
                    </button>
                </form>
            </main>
            <Footer />
        </>
    )
}
export default TargetCareer
