const LocationPref = () => {
    return(
        <div dir="rtl" className="bg-[#1A1A34] p-4 rounded-xl">
            <div className="flex justify-between items-center">
                <h4 className="text-white">نظام العمل المفضل</h4>
                <p className="text-gray-700">اختر نمطاً واحداً </p>
            </div>

            <div className="flex justify-between items-center gap-3px">

                <label className="flex-1 flex flex-col items-center gap-2 p-4 cursor-pointer bg-[#14172E] border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="location" value="online" className="peer sr-only"/>
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">home_work</span>
                    <span className="text-sm text-white">عن بُعد</span>
                </label>

                <label className="flex-1 flex flex-col items-center gap-2 p-4 cursor-pointer bg-[#14172E] border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="location" value="onsite" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">apartment</span>
                    <span className="text-sm text-white">حضوري</span>
                </label>

                <label className="flex-1 flex flex-col items-center gap-2 p-4 cursor-pointer bg-[#14172E] border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="location" value="hybrid" className="peer sr-only" />
                    <span className="material-symbols-outlined text-gray-300 peer-checked:text-purple-300">swap_horiz</span>
                    <span className="text-sm text-white">هجين</span>
                </label>
            </div>
        </div>
    )
}
export default LocationPref