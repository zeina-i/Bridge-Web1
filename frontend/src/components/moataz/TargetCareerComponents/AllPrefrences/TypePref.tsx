const TypePref = () => {
    return(
        <div dir="rtl" className="bg-[#1A1A34] p-3 sm:p-4 rounded-xl flex flex-col gap-3">
            <h4 className="text-white">نوع الفرصة المستهدفة</h4>
            <div className="flex flex-col sm:flex-row gap-2">

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="type" value="coop" className="peer sr-only"/>
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">school</span>
                    <span className="text-sm font-bold text-white">تدريب تعاوني جامعي (Co-op)</span>
                    <span className="text-xs text-gray-400">متوافق مع خطط الجامعات الفلسطينية</span>
                </label>

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="type" value="fulltime" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">work</span>
                    <span className="text-sm font-bold text-white">وظيفة بدوام كامل للخريجين</span>
                    <span className="text-xs text-gray-400">عقود رسمية ودخول مباشر للسوق</span>
                </label>

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="type" value="freelance" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">hub</span>
                    <span className="text-sm font-bold text-white">عمل حر ومشاريع تعاقدية</span>
                    <span className="text-xs text-gray-400">مشاريع تقنية مستقلة ومرنة</span>
                </label>
            </div>
        </div>
    )
}
export default TypePref