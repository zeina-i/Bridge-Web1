import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import CurrentSkillsProgress, { type CurrentSkillsProgressInfo } from "../components/SkillAnalysisComponents/CurrentSkillsProgress"
import GapsSection from "../components/SkillAnalysisComponents/GapsSection"
import type { GapCardInfo } from "../components/SkillAnalysisComponents/GapCard"

const API = "https://6b1a54fd9db001fe3a895252.mockapi.io/Plan"

type Plan = {
    job: string,
    match: number,
    skills: CurrentSkillsProgressInfo[],
    steps: { skill?: string, title: string, weeks: number, tasks: { title: string, done: boolean }[] }[]
}

const SkillAnalysis = () => {
    const [plan, setPlan] = useState<Plan | null>(null)
    const id = localStorage.getItem("planId")

    useEffect(() => {
        if (!id) return

        const loadPlan = async () => {
            const response = await fetch(`${API}/${id}`)
            if (!response.ok) {
                alert("تعذر تحميل الخطة")
                return
            }
            setPlan(await response.json())
        }

        loadPlan()
    }, [id])

    const toggleTask = async (stepIndex: number, taskIndex: number) => {
        if (!plan) return
        const updated = structuredClone(plan)
        const task = updated.steps[stepIndex].tasks[taskIndex]
        task.done = !task.done
        setPlan(updated)

        const response = await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated)
        })
        if (!response.ok) alert("تعذر حفظ التغيير")
    }

    if (!id) return <p>لا توجد خطة بعد</p>
    if (!plan) return <p>جاري التحميل...</p>

    const gaps: GapCardInfo[] = plan.steps.map(step => {
        const percentage = plan.skills.find(s => s.title === step.skill)?.percentage ?? 0
        return {
            urgency: percentage < 40 ? "أولوية قصوى" : "أولوية متوسطة",
            urgencycolor: percentage < 40 ? "#831843" : "#581C87",
            gapPercent: 100 - percentage,
            icon: "school",
            title: step.title,
            text: `المدة المقترحة بالأسابيع: ${step.weeks}`,
            color: "#D8B4FE",
            list: step.tasks.map(t => ({ title: t.title, done: t.done, duration: "" }))
        }
    })

    return (
        <>
            <Navbar pageName="تحليل المهارات" />
            <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8 text-white">
                <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-8">
                    <h2 className="text-lg sm:text-xl font-bold">{plan.job} ({plan.match}%)</h2>
                    <CurrentSkillsProgress list={plan.skills} />
                    <GapsSection list={gaps} onToggle={toggleTask} />
                </div>
            </main>
            <Footer />
        </>
    )
}
export default SkillAnalysis