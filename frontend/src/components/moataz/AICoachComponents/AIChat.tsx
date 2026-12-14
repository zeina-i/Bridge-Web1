import { useState } from "react";
import ButtonWithIcon from "../ButtonWithIcon";
import CardWithIcon from "../CardWithIcon";
import { getCvText } from "../../../api/profileApi";

type ChatMessage = {
    sender: string;
    text: string;
};

const WELCOME: ChatMessage = {
    sender: "AI",
    text: "مرحباً! أنا مستشارك الذكي. كيف يمكنني مساعدتك في تحسين سيرتك الذاتية؟"
};

const AIChat = () => {
    const [msg, setMsg] = useState("");
    const [msgList, setMsgList] = useState<ChatMessage[]>([WELCOME]);
    const [loading, setLoading] = useState(false);

    const SendMessage = async () => {
        const currentMsg = msg.trim();
        if (!currentMsg || loading) return;

        setMsgList(prev => [...prev, { sender: "User", text: currentMsg }]);
        setMsg("");
        setLoading(true);

        try {
        const cvText = await getCvText();
        const response = await fetch("http://localhost:5000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: currentMsg,
                history: msgList,
                cvText
            })
        });

        const reply = response.ok
            ? (await response.json()).reply
            : "عذراً، حدث خطأ أثناء الاتصال. حاول مرة أخرى.";

        setMsgList(prev => [...prev, { sender: "AI", text: reply }]);
        } catch {
            setMsgList(prev => [...prev, { sender: 'AI', text: 'تعذّر الاتصال بالمستشار. حاول مرة أخرى.' }]);
        } finally {
            setLoading(false);
        }
    };

    const ResetChat = () => setMsgList([WELCOME]);

    return (
        <div className="bg-[#1A1A34] rounded-2xl p-3 sm:p-5" dir="rtl">
            <div className="flex justify-between items-center gap-2 mb-4 sm:mb-5">
                <div className="flex-1 min-w-0">
                    <CardWithIcon
                        icon="smart_toy"
                        header="مستشارك جسر الذكي"
                        text="متصل الآن وجاهز للمساعدة"
                    />
                </div>
                <ButtonWithIcon
                    icon="refresh"
                    text=""
                    BGcolor="transparent"
                    color="#9CA3AF"
                    onClick={ResetChat}
                />
            </div>

            <div className="bg-[#080817] rounded-xl p-3 sm:p-4 mb-4 max-h-96 overflow-y-auto">
                {msgList.map((item, index) => (
                    <div
                        key={index}
                        className={`flex flex-col mb-4 ${item.sender === "User" ? "items-start" : "items-end"}`}>
                        <p className="text-xs text-gray-400 mb-1">{item.sender === "User" ? "أنت" : "مستشارك الذكي"}</p>
                        <p className={`p-3 rounded-xl max-w-[90%] sm:max-w-[85%] text-sm whitespace-pre-wrap ${item.sender === "User" ? "bg-purple-300 text-[#1A1A34]" : "bg-[#292943] text-white"}`}>
                            {item.text}
                        </p>
                    </div>
                ))}
                {loading && <p className="text-xs text-gray-400">جاري الكتابة...</p>}
            </div>

            <div className="flex items-center gap-2 bg-[#080817] rounded-xl p-2">
                <input
                    type="text"
                    value={msg}
                    onChange={event => setMsg(event.target.value)}
                    onKeyDown={event => { if (event.key === "Enter") SendMessage(); }}
                    placeholder="اطرح سؤالك لمستشارك الذكي..."
                    className="bg-transparent flex-1 min-w-0 text-white text-sm px-2 outline-none"
                />
                <ButtonWithIcon
                    icon="send"
                    text=""
                    BGcolor="#D8B4FE"
                    color="#1A1A34"
                    onClick={SendMessage}
                />
            </div>
        </div>
    );
};

export default AIChat;
