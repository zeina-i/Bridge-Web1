import CardWithIcon from "../CardWithIcon";

export type JobCategory = "WEB" | "CYBER" | "DATA" | "SYSTEMS";

export type JobCardInfo = {
    icon: string,
    header: string,
    text: string,
    category: JobCategory,
    demand: string,
    salary: string,
    keywords: string[]
};

type JobCardProps = {
    info: JobCardInfo,
    selected: boolean,
    onSelect: () => void
};

const JobCard = ({ info, selected, onSelect }: JobCardProps) => {
    return (
        <div dir="rtl" className="bg-[#1A1A34] rounded-xl p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex justify-between items-center gap-3">
                <div className="flex-1 min-w-0">
                    <CardWithIcon
                        icon={info.icon}
                        header={info.header}
                        text={info.text}
                    />
                </div>
                <label className="group cursor-pointer flex-none">
                    <input
                        type="radio"
                        name="job"
                        value={info.header}
                        checked={selected}
                        onChange={onSelect}
                        required
                        className="peer sr-only"
                    />
                    <span className="size-8 flex-none flex items-center justify-center rounded-full bg-[#2A2A45] text-gray-500 group-hover:text-purple-300 peer-checked:bg-purple-300 peer-checked:text-purple-900 peer-checked:group-hover:text-purple-900">
                        <span dir="ltr" className="material-symbols-outlined text-lg leading-none select-none">check</span>
                    </span>
                </label>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                    <p className="text-sm text-gray-400">الطلب في السوق</p>
                    <p className="font-bold text-cyan-300">{info.demand}</p>
                </div>

                <div>
                    <p className="text-sm text-gray-400">متوسط الراتب المتوقع</p>
                    <p className="font-bold text-pink-300">{info.salary}</p>
                </div>
            </div>

            <div className="flex justify-start items-center gap-2 flex-wrap">
                {info.keywords.map(key =>
                    <div key={key} className="bg-[#2A2A45] text-gray-200 text-xs px-3 py-1.5 rounded">{key}</div>)}
            </div>
        </div>
    );
};

export default JobCard;