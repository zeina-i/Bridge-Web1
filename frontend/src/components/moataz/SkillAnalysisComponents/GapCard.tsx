import { useState } from "react"
import ListOfSteps, { type StepInfo } from "./ListOfSteps"

export type GapCardInfo = {
    urgency : string,
    urgencycolor : string,
    gapPercent : number,
    icon : string,
    title : string,
    text : string,
    color: string,
    list: StepInfo[]
}

const GapCard = ({card, onToggle}:{card:GapCardInfo, onToggle:(index:number)=>void}) => {
    const [open, setOpen] = useState(false)

    return(
        <div className="bg-[#13172D] rounded-lg p-4 sm:p-5 w-full flex flex-col gap-4" dir="rtl">

            <div className="flex justify-between items-center gap-2">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-white text-xs px-3 py-1 rounded-full border border-white/30" style={{backgroundColor:card.urgencycolor}}>
                        {card.urgency}
                    </span>
                    <span className="text-gray-400 text-sm">فجوة {card.gapPercent}%</span>
                </div>
                <span className="material-symbols-outlined text-pink-300 flex-none">{card.icon}</span>
            </div>

            <div className="flex flex-col gap-2">
                <h3 className="text-white font-bold text-lg">{card.title}</h3>
                <p className="text-gray-400 text-sm">{card.text}</p>
            </div>

            <button type="button" onClick={() => setOpen(prev => !prev)}
                className="w-fit flex items-center gap-2 bg-pink-300 text-pink-900 font-bold rounded-lg px-4 py-2 cursor-pointer hover:bg-pink-200 active:scale-95">
                <span className="material-symbols-outlined">{open ? "expand_less" : "add_circle"}</span>
                {open ? "إخفاء الخطوات" : "عرض الخطوات"}
            </button>

            {open && <ListOfSteps color={card.color} list={card.list} onToggle={onToggle} />}
        </div>
    )
}
export default GapCard
