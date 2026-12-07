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
        <div dir="rtl" className="bg-[#1A1A34] p-5">
            <div className="flex justify-between items-center">
                <CardWithIcon
                    icon={info.icon}
                    header={info.header}
                    text={info.text}
                />

                <label className="cursor-pointer">
                    <input
                        type="radio"
                        name="job"
                        value={info.header}
                        checked={selected}
                        onChange={onSelect}
                        required
                        className="peer sr-only"
                    />

                    <span className="material-symbols-outlined size-8 flex items-center justify-center rounded-full bg-[#2A2A45] text-transparent text-lg peer-checked:bg-purple-300 peer-checked:text-purple-900">
                        check
                    </span>
                </label>
            </div>

            <div className="flex justify-between items-center">
                <div>
                    <p className="text-sm text-gray-700">الطلب في السوق</p>
                    <p className="font-bold text-cyan-300">{info.demand}</p>
                </div>

                <div>
                    <p className="text-sm text-gray-700">متوسط الراتب المتوقع</p>
                    <p className="font-bold text-pink-300">{info.salary}</p>
                </div>
            </div>

            <div className="flex justify-start items-center gap-2 flex-wrap">
                {info.keywords.map(key => (
                    <div key={key} className="bg-[#2A2A45] text-gray-200 text-xs px-3 py-1.5">
                        {key}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JobCard;