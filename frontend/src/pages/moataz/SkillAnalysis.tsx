import Footer from "../../components/shared/Footer"
import CurrentSkillsProgress, { type CurrentSkillsProgressInfo } from "../../components/moataz/SkillAnalysisComponents/CurrentSkillsProgress"
import GapsSection from "../../components/moataz/SkillAnalysisComponents/GapsSection"
import type { GapCardInfo } from "../../components/moataz/SkillAnalysisComponents/GapCard"
import useFetch from "../../hooks/useFetch"
import { useState } from "react"
import Button from "../../components/shared/Button"
const API = "https://6b1a54fd9db001fe3a895252.mockapi.io/Plan"

type Plan = {
    job: string,
    match: number,
    skills: CurrentSkillsProgressInfo[],
    steps: { skill?: string, title: string, weeks: number, tasks: { title: string, done: boolean }[] }[]
}

const SkillAnalysis = () => {
    const id = localStorage.getItem("planId")
    const { data: plan, setData: setPlan, error } = useFetch<Plan>(id ? `${API}/${id}` : null)
    const [saving, setSaving] = useState(false)
    const [saveError, setSaveError] = useState('')
    const toggleTask = async (stepIndex: number, taskIndex: number) => {
        if (!plan || saving) return
        const updated = structuredClone(plan)
        const task = updated.steps[stepIndex].tasks[taskIndex]
        task.done = !task.done
        setSaving(true)
        setSaveError('')
        try {
            const response = await fetch(`${API}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updated)
            })
            if (!response.ok) throw new Error('Save failed')
            setPlan(updated)
        } catch {
            setSaveError('تعذّر حفظ التغيير. حاول مرة أخرى.')
        } finally {
            setSaving(false)
        }
    }

    if (!id) return <div className="mx-auto w-full max-w-3xl p-4"><p className="mb-3">لا توجد خطة بعد.</p><Button to="/career-goal" text="إنشاء خطة مهنية" /></div>
    if (error) return <p role="alert" className="p-4 text-red-300">{error}</p>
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
            <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8 text-white">
                <div className="max-w-6xl mx-auto flex flex-col gap-6 sm:gap-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                         تحليل فجوة المهارات
                    </h1>
                    <p className="text-gray-500 text-sm sm:text-base">
                         اكتشف مدى توافق مهاراتك الحالية مع متطلبات وظيفتك المستهدفة،
                         وتابع خطة تطوير مهاراتك خطوة بخطوة للوصول إلى هدفك المهني.
                    </p>
                    <h2 className="text-lg sm:text-xl font-bold">{plan.job} ({plan.match}%)</h2>
                    <CurrentSkillsProgress list={plan.skills} />
                    {saveError && <p role="alert" className="text-sm text-red-300">{saveError}</p>}
                    <fieldset disabled={saving} className="min-w-0 disabled:opacity-60"><GapsSection list={gaps} onToggle={toggleTask} /></fieldset>
                </div>
            </main>
            <Footer />
        </>
    )
}
export default SkillAnalysis
