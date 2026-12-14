import type { GapCardInfo } from "./GapCard"
import GapCard from "./GapCard"

const GapsSection = ({list,onToggle}: {list:GapCardInfo[],onToggle:(gap:number,task:number)=>void}) => {
    return(
        <div className="flex flex-col gap-4">
            {list.map((item,i)=> 
                <GapCard key={item.title} card={item} onToggle={task => onToggle(i, task)}></GapCard>
            )}
        </div>
    )

} 
export default GapsSection