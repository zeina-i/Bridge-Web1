const ProgressBar = ({title, percentage, color}: {title:string,percentage:number,color:string}) => {
    return(
        <div className="bg-[#13172D] rounded-lg p-3 w-full" dir="rtl">
            <div className="flex justify-between items-center mb-2">
                <span className="text-white text-sm">{title}</span>
                <span style={{ color: color }}>{percentage}%</span>
            </div>
            <div className="rounded-full h-1.5 w-full bg-gray-700">
                <div className="rounded-full h-full" style={{width: `${percentage}%`, backgroundColor: color}}></div>
            </div>
        </div>
    )
}

export default ProgressBar;