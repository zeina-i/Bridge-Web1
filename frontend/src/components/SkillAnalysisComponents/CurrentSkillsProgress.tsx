import ProgressBar from "../ProgressBar"

export type CurrentSkillsProgressInfo = {
    title:string,
    percentage:number,
    color:string
}

const CurrentSkillsProgress = ({list}:{list:CurrentSkillsProgressInfo[]}) => {
    return(
        <div className="rtl">
            <h2 className=" text-purple-300">مؤشر تقدم المهارات</h2>
            {list.map(item =>
                 <div className="flex flex-col items-center gap-2" key={item.title}>
                <ProgressBar title={item.title} percentage={item.percentage} color={item.color}></ProgressBar>
                </div>
            )}
        </div>
    )
}

export default CurrentSkillsProgress