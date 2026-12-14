import { useState } from "react"
import JobCard, { type JobCardInfo } from "./JobCard"
import JobFilter, { type FilterValue } from "./JobFilter"

type AvailableJobsProps = {
    list: JobCardInfo[],
    selectedJob: string,
    onSelectJob: (header: string) => void
}

const AvailableJobs = ({list, selectedJob, onSelectJob}: AvailableJobsProps) => {
    const [Filter, SetFilter] = useState<FilterValue>("ALL")
    const [Search, SetSearch] = useState("")

    const FilteredList = list.filter(item => {
        const matchesSearch =
            item.header.toLowerCase().includes(Search.toLowerCase()) ||
            item.keywords.some(key => key.toLowerCase().includes(Search.toLowerCase()))
        const matchesFilter = Filter === "ALL" || item.category === Filter
        return matchesSearch && matchesFilter
    })

    return (
        <div dir="rtl" className="flex flex-col gap-4">
            <JobFilter filter={Filter} search={Search} OnFilterChange={SetFilter} OnSearchChange={SetSearch} />
            <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="flex items-center gap-2 text-white"><span className="material-symbols-outlined text-pink-300">explore</span> الأدوار الوظيفية المستهدفة</h3>
                <p className="text-cyan-300 text-sm">{FilteredList.length} مسارات متوافقة</p>
            </div>
            {FilteredList.map(item => (
                <JobCard key={item.header} info={item} selected={selectedJob === item.header} onSelect={() => onSelectJob(item.header)} />
            ))}
        </div>
    )
}
export default AvailableJobs