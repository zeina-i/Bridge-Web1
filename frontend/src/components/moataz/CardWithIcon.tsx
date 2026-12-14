const CardWithIcon = ({icon, header, text}: {icon: string, header: string, text: string}) => {
    return(
        <div className="flex items-start bg-[#1A1A34] rounded-xl gap-3 p-3 sm:p-4" dir="rtl">
            <span className="material-symbols-outlined p-2 rounded-lg bg-[#2A2A45] text-purple-300 shrink-0">{icon}</span>
            <div className="min-w-0">
                <h3 className="font-bold text-sm text-white">{header}</h3>
                <p className="text-xs sm:text-sm text-gray-400">{text}</p>
            </div>
        </div>
    )
}

export default CardWithIcon;