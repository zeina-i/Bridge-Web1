const citylist: string [] =["نابلس", "رام الله", "جنين", "طولكرم", "قلقيلية", "الخليل", "بيت لحم", "أريحا", "لا توجد مدينة محددة"]
const CityPref = ()=>{
    return(
        <div dir="rtl" className="bg-[#1A1A34] p-4 rounded-xl">
            <h4 className="text-white"><span className="material-symbols-outlined text-pink-300">location_on</span>المدينة أو المنطقة المفضلة</h4>
            <div className="flex items-center flex-wrap gap-1">
                {citylist.map((city,index) => 
                 <label key={index} className="bg-[#14172E] p-4 cursor-pointer border border-transparent has-checked:border-purple-300">
                    <input type="radio" name="city" value={city} className="peer sr-only"/>
                    <span className="text-white peer-checked:text-purple-300">{city}</span>
                </label>)}
            </div>
        </div>
    )
} 
export default CityPref