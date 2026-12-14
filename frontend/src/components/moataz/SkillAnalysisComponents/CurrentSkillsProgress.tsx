import ProgressBar from "../ProgressBar"

export type CurrentSkillsProgressInfo = {
    title:string,
    percentage:number,
    color:string
}

const CurrentSkillsProgress = ({list}:{list:CurrentSkillsProgressInfo[]}) => {
    return(
        <div dir="rtl" className="flex flex-col gap-3">
            <h2 className="text-purple-300">مؤشر تقدم المهارات</h2>
            {list.map(item =>
                <ProgressBar key={item.title} title={item.title} percentage={item.percentage} color={item.color} />
            )}
        </div>
    )
}

export default CurrentSkillsProgress