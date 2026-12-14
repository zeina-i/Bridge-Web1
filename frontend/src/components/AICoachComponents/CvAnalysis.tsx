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
            </div>
        </div>
    )
}

export default CvAnalysis