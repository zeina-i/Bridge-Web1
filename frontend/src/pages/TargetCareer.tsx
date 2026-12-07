import { useEffect, useState, type ComponentProps } from "react"
import AvailableJobs from "../components/TargetCareerComponents/AvailableJobs"
import type { JobCardInfo } from "../components/TargetCareerComponents/JobCard"
import LocationPref from "../components/TargetCareerComponents/AllPrefrences/LocationPref"
import TypePref from "../components/TargetCareerComponents/AllPrefrences/TypePref"
import CityPref from "../components/TargetCareerComponents/AllPrefrences/CityPref"
import TimePref from "../components/TargetCareerComponents/AllPrefrences/TimePref"

const TargetCareer = () => {
    const [jobs, setJobs] = useState<JobCardInfo[]>([])
    const [SelectedJob, SetSelectedJob] = useState("")

    const fetchData = async () => {
        const response = await fetch("/Jobs.json")
        const data = await response.json()
        setJobs(data)
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleSubmit: ComponentProps<"form">["onSubmit"] = event => {
        event.preventDefault()
        const data = {...Object.fromEntries(new FormData(event.currentTarget)), job: SelectedJob}
        localStorage.setItem("targetCareer", JSON.stringify(data))
        console.log(data)
    }

    return (
        <main dir="rtl" className="min-h-screen bg-[#080718] p-4 sm:p-8">
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto flex flex-col gap-10">

                <AvailableJobs list={jobs} selectedJob={SelectedJob} onSelectJob={SetSelectedJob} />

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

                <button type="submit" className="bg-purple-300 text-purple-900 font-bold rounded-lg p-3 cursor-pointer">
                    حفظ
                </button>
            </form>
        </main>
    )
}
export default TargetCareer