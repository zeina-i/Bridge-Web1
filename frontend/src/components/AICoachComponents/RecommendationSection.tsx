import RecommendationCard from "../RecommendationCard";

type Recommendation = {
    icon: string;
    header: string;
    text: string;
    urgency: string;
    BGcolor: string;
    color: string;
    buttonIcon: string;
    buttonText: string;
};

const RecommendationSection = ({ list }: { list: Recommendation[] }) => {

    function handleClick(header: string) {
        console.log("Clicked recommendation:", header);
    }

    return (
        <div dir="rtl">
            <div className="flex justify-between items-center">
                <h3>
                    <span className="material-symbols-outlined">lightbulb</span>
                    توصيات التحسين الفورية
                </h3>
                <div>نقطة متوقعة {list.length}</div>
            </div>

            {list.map(item => (
                <RecommendationCard
                    key={item.header}
                    {...item}
                    onClick={() => handleClick(item.header)}
                />
            ))}
        </div>
    );
};

export default RecommendationSection;