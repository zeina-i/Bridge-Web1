import CardWithIcon from './CardWithIcon'
import ButtonWithIcon from './ButtonWithIcon'

export type RecommendationCardProps = {
    icon: string
    header: string
    text: string
    urgency: string
    BGcolor: string
    color : string
    buttonIcon: string
    buttonText: string
    onClick: () => void
}

const RecommendationCard = ({ icon, header, text, urgency, BGcolor,color, buttonIcon, buttonText, onClick }: RecommendationCardProps) => {
    return (
        <div className="bg-[#1A1A34] rounded-xl p-4 mb-3" dir="rtl">
            <div className="flex justify-between items-start gap-2">
                <CardWithIcon icon={icon} header={header} text={text}/>
                <span className="text-xs text-pink-300 bg-[#13172D] px-2 py-1 rounded shrink-0">{urgency}</span>
            </div>
            <div className="mt-3">
                <ButtonWithIcon icon={buttonIcon} text={buttonText} BGcolor={BGcolor} color={color} onClick={onClick} />
            </div>
        </div>
    )
}

export default RecommendationCard;