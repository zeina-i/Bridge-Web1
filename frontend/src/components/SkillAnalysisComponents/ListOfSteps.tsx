import { useState } from "react"
import ProgressBar from "../ProgressBar"

export type StepInfo = {
    title:string,
    duration:string
}

const ListOfSteps = ({color,list}:{color:string,list:StepInfo[]}) => {

    const [doneTasks,setDoneTasks]=useState<string[]>([])
    const toggle = (title:string) => {
        setDoneTasks(doneTasks.includes(title) ? doneTasks.filter(t => t !== title) : [...doneTasks, title])
    }

    const completed = list.filter(item => doneTasks.includes(item.title)).length
    const percent = list.length ? Math.round(completed / list.length * 100) : 0

    return (
        <div className="flex flex-col gap-2 items-center " dir="rtl">
            <ProgressBar title="تقدم المرحلة الحالية " color={color} percentage={percent}></ProgressBar>
            {list.map(item =>
                 <div key={item.title} className="bg-[#1A1A34] flex justify-between items-center p-3">
                    <div className="flex items-center gap-2">
                        <input type="checkbox"/>
                        <p className={doneTasks.includes(item.title) ? "line-through text-gray-500" : "text-white"}>{item.title}</p>
                    </div>
                    <p className="text-gray-400">{item.duration}</p>
                </div>)}
        </div>
    )
}
export default ListOfSteps