import type { GapCardInfo } from "./GapCard"
import GapCard from "./GapCard"

const GapsSection = ({list}: {list:GapCardInfo[]}) => {
    return(
        <div className="flex flex-col gap-4">
            {list.map(item=> 
                <GapCard key={item.title} card={item}></GapCard>
            )}
        </div>
    )

} 
export default GapsSection