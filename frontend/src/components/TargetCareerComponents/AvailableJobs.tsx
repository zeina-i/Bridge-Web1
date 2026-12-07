import { useState } from "react";
import JobCard, { type JobCardInfo } from "./JobCard";
import JobFilter, { type FilterValue } from "./JobFilter";

const AvailableJobs = ({ list }: { list: JobCardInfo[] }) => {

    const [Filter, SetFilter] = useState<FilterValue>("ALL");
    const [Search, SetSearch] = useState("");
    const [SelectedJob, SetSelectedJob] = useState("");

    const handleFilterChange = (value: FilterValue) => {
        SetFilter(value);
    };

    const handleSearchChange = (value: string) => {
        SetSearch(value);
    };

    const FilteredList = list.filter(item => {
        const matchesSearch =
            item.header.toLowerCase().includes(Search.toLowerCase()) ||
            item.keywords.some(key => key.toLowerCase().includes(Search.toLowerCase()) );
        const matchesFilter =
            Filter === "ALL" || item.category === Filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div dir="rtl" className="flex flex-col gap-4">
            <JobFilter
                filter={Filter}
                search={Search}
                OnFilterChange={handleFilterChange}
                OnSearchChange={handleSearchChange}
            />
            <div className="flex justify-between items-center">
                <h3 className="text-white">
                    <span className="material-symbols-outlined text-pink-300">
                        explore
                    </span>
                    الأدوار الوظيفية المستهدفة
                </h3>
                <p className="text-cyan-300">
                    {FilteredList.length}: مسارات متوافقة
                </p>
            </div>

            <div className="flex flex-col gap-3">
                {FilteredList.map(item => (
                    <JobCard key={item.header} info={item} selected={SelectedJob === item.header} onSelect={() => SetSelectedJob(item.header)}/>
                ))}
            </div>
            {FilteredList.length === 0 && (
                <p className="text-gray-400 text-center py-6"> لم يتم العثور على وظائف مطابقة.</p> )}
        </div>
    );
};
export default AvailableJobs;