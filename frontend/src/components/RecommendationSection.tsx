import RecommendationCard,{type RecommendationCardProps} from "./RecommendationCard";

const RecommendationSection = ({list} : {list:RecommendationCardProps[]}) => {
    return(
        <div dir="rtl">
            <div className="flex justify-between items-center">
                <h3><span className="material-symbols-outlined">lightbulb</span>توصيات التحسين الفورية</h3>
                <div>نقطة متوقعة {list.length}</div>
            </div>
            {list.map(item => {return <RecommendationCard key={item.header} {...item} ></RecommendationCard>})}
        </div>
    )
}
export default RecommendationSection;