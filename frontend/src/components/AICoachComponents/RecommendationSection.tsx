import RecommendationCard from "../RecommendationCard";

type Recommendation = {
    icon: string;
    header: string;
    text: string;
    urgency: string;
};

const RecommendationSection = ({ list }: { list: Recommendation[] }) => {
    return (
        <div dir="rtl">
            <div className="flex justify-between items-center">
                <h3>
                    <span className="material-symbols-outlined">lightbulb</span>
                    توصيات التحسين الفورية
                </h3>
                <div>{list.length} توصيات</div>
            </div>

            {list.map(item => (
                <RecommendationCard key={item.header} {...item} />
            ))}
        </div>
    );
};

export default RecommendationSection;