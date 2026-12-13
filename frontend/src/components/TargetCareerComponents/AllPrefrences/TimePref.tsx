const TimePref = () => {

    return(
        <div dir="rtl" className="bg-[#1A1A34] p-3 sm:p-4 rounded-xl flex flex-col gap-3">

            <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-cyan-300">event_available</span>
                <div className="flex flex-col gap-1.5">
                    <h4 className="text-white">أفق التخرج والجاهزية الزمنية</h4>
                    <p className="text-gray-500 text-sm">متى تود بدء التدريب أو الالتحاق بالعمل الفعلي؟</p>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="time" value="now" className="peer sr-only"/>
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">bolt</span>
                    <span className="text-sm font-bold text-white">مباشرة</span>
                    <span className="text-xs text-gray-400">خلال هذا الشهر</span>
                </label>

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="time" value="3months" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">schedule</span>
                    <span className="text-sm font-bold text-white">خلال 3 أشهر</span>
                    <span className="text-xs text-gray-400">الفصل القادم</span>
                </label>

                <label className="flex-1 flex flex-col items-center text-center gap-2 p-4 cursor-pointer bg-[#14172E] rounded-lg border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="time" value="graduation" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">school</span>
                    <span className="text-sm font-bold text-white">بعد التخرج</span>
                    <span className="text-xs text-gray-400">صيف 2027</span>
                </label>
            </div>
        </div>
    )
}

export default TimePref;