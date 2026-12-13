import CardWithIcon from '../CardWithIcon'
import ProgressBar from '../ProgressBar'

export type CvData = {
    percent: number
    icon: string
    header: string
    text: string
    stats: { title: string; percentage: number; color: string }[]
}

const CvAnalysis = ({ data }: { data: CvData }) => {
<<<<<<< HEAD
    return (
        <div className="bg-[#1A1A34] rounded-xl p-4 sm:p-6 flex flex-col gap-4" dir="rtl">
            <CardWithIcon icon={data.icon} header={data.header} text={data.text} />
            <ProgressBar title="التقييم العام" percentage={data.percent} color="#d8b4fe" />
            <div className="flex flex-wrap gap-3">
                {data.stats.map(stat => (
                    <div key={stat.title} className="w-full sm:w-[calc(50%-6px)]">
                        <ProgressBar {...stat} />
                    </div>
                ))}
=======
    const [first, second, third, fourth] = data.stats

    return(
        <div className="bg-[#1A1A34] rounded-xl p-4 sm:p-6" dir="rtl">
            <CardWithIcon icon={data.icon} header={data.header} text={data.text}></CardWithIcon>
                <ProgressBar title="التقييم العام" percentage={data.percent} color="#d8b4fe" />
            <div className="flex gap-2 sm:gap-3 mt-4">
                <ProgressBar {...first}></ProgressBar>
                <ProgressBar {...second}></ProgressBar>
            </div>
            <div className="flex gap-2 sm:gap-3 mt-2 sm:mt-3">
                <ProgressBar {...third}></ProgressBar>
                <ProgressBar {...fourth}></ProgressBar>
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
            </div>
        </div>
    )
}

export default CvAnalysis