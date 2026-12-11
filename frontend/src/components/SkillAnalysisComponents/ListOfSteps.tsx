import ProgressBar from "../ProgressBar"

export type StepInfo = { title: string, duration: string, done: boolean }

const ListOfSteps = ({color="#A78BFA",list,onToggle}:{color?:string,list:StepInfo[],onToggle:(index:number)=>void}) => {
    const completed = list.filter(item => item.done).length
    const percent = list.length ? Math.round(completed / list.length * 100) : 0

    return (
        <div className="flex flex-col gap-2" dir="rtl">
            <ProgressBar title="تقدم المرحلة الحالية" color={color} percentage={percent} />
            {list.map((item, index) =>
                <div key={index} className="bg-[#1A1A34] flex justify-between items-center p-3">
                    <div className="flex items-center gap-2">
                        <input type="checkbox" className="cursor-pointer" checked={item.done} onChange={() => onToggle(index)} />
                        <p className={item.done ? "line-through text-gray-500" : "text-white"}>{item.title}</p>
                    </div>
                    <p className="text-gray-400">{item.duration}</p>
                </div>)}
        </div>
    )
}
export default ListOfSteps