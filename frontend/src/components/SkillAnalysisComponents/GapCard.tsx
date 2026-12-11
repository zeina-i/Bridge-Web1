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
        list:StepInfo[]
    }

    const GapCard = ({card,onToggle}:{card:GapCardInfo,onToggle:(index:number)=>void}) => {
        const [open, setOpen] = useState(false)
        return(
            <div className="bg-[#13172D] rounded-lg p-3 flex-1" dir="rtl">

                <div className="flex justify-between items-center">
                    <div className="flex justify-between items-center gap-1">
                        <span style={{backgroundColor:card.urgencycolor}}>{card.urgency}</span>
                        <span>{card.gapPercent}%</span>
                    </div>
                    <span className="material-symbols-outlined">{card.icon}</span>
                </div>

                <h3 className="text-white">{card.title}</h3>
                <p className="text-gray-400">{card.text}</p>
                
                <button className="bg-pink-300 text-white flex items-center px-4 py-2 cursor-pointer" onClick={()=> setOpen(prev => !prev)}>
                    <span className="material-symbols-outlined">{open ? "expand_less" : "add_circle"}</span>
                    {open ? "إخفاء الخطوات" : "عرض الخطوات"}</button>
                    {open && <ListOfSteps color={card.color} list={card.list}></ListOfSteps>}
            </div>
        )
    }
    export default GapCard
