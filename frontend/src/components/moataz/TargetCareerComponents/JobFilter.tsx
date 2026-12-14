import type { JobCategory } from "./JobCard"
export type FilterValue = "ALL" | JobCategory
const categories: {value: FilterValue, label: string}[] = [
    { value: "ALL", label: "الكل" },
    { value: "WEB", label: "تطوير الويب" },
    { value: "CYBER", label: "الأمن السيبراني" },
    { value: "DATA", label: "علم البيانات" },
    { value: "SYSTEMS", label: "هندسة النظم" }]

type JobFilterProps = {
    filter : FilterValue,
    search : string,
    OnFilterChange :(value: FilterValue) => void,
    OnSearchChange : (value: string) => void
}

const JobFilter = ({filter,search,OnFilterChange,OnSearchChange} : JobFilterProps) => {
    return(
        <div dir="rtl" className="flex flex-col gap-3">
            <div className="flex items-center gap-3 bg-[#1A1A34] text-gray-400 rounded-lg px-3 py-2">
                <span className="material-symbols-outlined">search</span>
                <input type="search" value={search} onChange={event => OnSearchChange(event.target.value)} placeholder="ابحث عن وظيفة أو مهارة..."
                className="flex-1 min-w-0 bg-transparent text-sm text-white outline-none"
                />
                <span className="material-symbols-outlined">tune</span>
            </div>
            <div className="flex gap-2 flex-wrap">
            {categories.map(item => <button key={item.value} type="button" onClick={() => OnFilterChange(item.value)}
                            className={`px-3 sm:px-4 py-2 rounded-lg text-sm cursor-pointer ${filter === item.value
                                ? "bg-purple-300 text-purple-900 font-bold hover:bg-purple-200"
                                : "bg-[#1A1A34] text-gray-300 hover:bg-[#2A2A45] hover:text-white"}`}>
                            {item.label}</button>)}
            </div>
        </div>
    )
}
export default JobFilter