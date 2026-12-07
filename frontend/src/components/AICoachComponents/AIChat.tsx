
import { useState } from "react";
import ButtonWithIcon from "../ButtonWithIcon";
import CardWithIcon from "../CardWithIcon";
    type ChatMessage = {
    sender: string;
    text: string;
    };


const AIChat = () => {
    const [msg, setMsg] = useState("");
    const [msgList, setMsgList] = useState<ChatMessage[]>([{sender: "AI", text: "مرحباً! أنا مستشارك الذكي. كيف يمكنني مساعدتك في تحسين سيرتك الذاتية؟"}])

const SendMessage = async () => {
    console.log("SendMessage called");
    if (msg.trim() === "") {
        return;
    }
    const currentMsg = msg;
    setMsgList([
        ...msgList,
        {
            sender: "User",
            text: currentMsg
        }
    ]);
    setMsg("");
    try {
        const response = await fetch("http://localhost:5000/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: currentMsg,
                history: [...msgList,{sender: "User",text: currentMsg}]
            })
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        setMsgList(prev => [
            ...prev,
            {
                sender: "AI",
                text: data.reply
            }
        ]);

    } catch (error) {
        console.error("Chat error:", error);
        setMsgList(prev => [
            ...prev,
            {
                sender: "AI",
                text: "عذراً، حدث خطأ أثناء الاتصال. حاول مرة أخرى."
            }
        ]);
    }
};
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
                    className="bg-transparent flex-1 text-white text-sm px-2 outline-none">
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
