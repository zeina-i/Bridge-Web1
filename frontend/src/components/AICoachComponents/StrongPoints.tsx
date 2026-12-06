import CardWithIcon from "../CardWithIcon";

export type strength = {icon : string , header : string , text : string}

const StrongPoints = ({ list }: { list: strength[] }) => {
    return(
        <div dir="rtl">
            <div className="flex justify-between items-center">
                <h3 className="">
                    <span className="material-symbols-outlined text-cyan-300">stars</span>
                    نقاط القوة البارزة
                </h3>
                <div className="text-xs text-cyan-300 bg-[#13172D]"> المؤشرات الممتازة: {list.length}</div>
            </div>
            {list.map(item => {return <CardWithIcon key={item.header} {...item}></CardWithIcon>})}
        </div>
    )
}
export default StrongPoints;