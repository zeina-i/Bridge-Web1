
import { useState } from "react";
import ButtonWithIcon from "./ButtonWithIcon";
import CardWithIcon from "./CardWithIcon";

const AIChat = () => {

    const [msg, setMsg] = useState("");
    const [msgList, setMsgList] = useState([{sender: "AI", text: "مرحباً! أنا مستشارك الذكي. كيف يمكنني مساعدتك في تحسين سيرتك الذاتية؟"}])

    const SendMessage = () => {
        if (msg.trim() === "") {return}
        setMsgList([...msgList, {sender:"User",text:msg}])
        setMsg("")
    }

    const ResetChat = () => {
        setMsgList([{sender: "AI",text: "مرحباً! أنا مستشارك الذكي. كيف يمكنني مساعدتك في تحسين سيرتك الذاتية؟"}])
    }

    return (
        <div className="bg-[#1A1A34] rounded-2xl p-4 sm:p-5" dir="rtl">
            <div className="flex justify-between items-center mb-5">
                <CardWithIcon
                    icon="smart_toy"
                    header="مستشارك جسر الذكي"
                    text="متصل الآن وجاهز للمساعدة"
                />
                <ButtonWithIcon
                    icon="refresh"
                    text=""
                    BGcolor="transparent"
                    color="#9CA3AF"
                    onClick={ResetChat}
                />
            </div>

            <div className="bg-[#080817] rounded-xl p-4 mb-4">
                {msgList.map((item, index) => (
                    <div
                        key={index}
                        className={`flex flex-col mb-4 ${item.sender === "User" ? "items-start" : "items-end"}`}>
                        <p className="text-xs text-gray-400 mb-1">{item.sender === "User" ? "أنت" : "مستشارك الذكي"}</p>
                        <p className={`p-3 rounded-xl max-w-[85%] text-sm ${item.sender === "User" ? "bg-purple-300 text-[#1A1A34]": "bg-[#292943] text-white"}`}>
                            {item.text}
                        </p>
                    </div>
                ))}
            </div>

            <div className="flex items-center bg-[#080817] rounded-xl p-2">
                <input
                    type="text"
                    value={msg}
                    onChange={(event) => setMsg(event.target.value)}
                    onKeyDown={(event) => {if (event.key === "Enter") {SendMessage();}}}
                    placeholder="اطرح سؤالك لمستشارك الذكي..."
                    className="bg-transparent flex-1 text-white text-sm px-2">
                </input>
                <ButtonWithIcon
                    icon="send"
                    text=""
                    BGcolor="#D8B4FE"
                    color="#1A1A34"
                    onClick={SendMessage}>
                </ButtonWithIcon>
            </div>
        </div>
    );
};

export default AIChat;
