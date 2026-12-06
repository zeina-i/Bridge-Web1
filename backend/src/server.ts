import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// OLLAMA REQUEST FUNCTION
async function askOllama(prompt: string) {

    console.log("Generating AI response...");

    const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "qwen3:8b",
            prompt: prompt,
            stream: false
        })
    });

    if (!response.ok) {
        throw new Error(await response.text());
    }

    const data = await response.json();

    return data.response;
}

// CV ANALYSIS ROUTE
app.post("/api/analyze-cv", async (req, res) => {

    console.log("\nCV analysis request received.");

    const cvText = req.body.cvText;

    if (!cvText) {
        res.status(400).json({
            error: "CV text is required."
        });
        return;
    }

    try {
        const prompt = `
            You are a professional AI CV Coach.

            Analyze the following CV and provide detailed feedback.

            Evaluate:
            1. CV structure and organization.
            2. Skills and technical abilities.
            3. Education and experience.
            4. Grammar and writing quality.
            5. ATS compatibility.
            6. Areas that need improvement.

            Give practical suggestions.
            Do not invent information that is not present in the CV.

            CV:
            ${cvText}
        `;

        const analysis = await askOllama(prompt);

        res.json({
            analysis: analysis
        });

        console.log("CV analysis response sent.");

    } catch (error) {
        console.error("CV analysis error:", error);

        res.status(500).json({
            error: "Failed to analyze CV."
        });
    }
});

// AI CHAT ROUTE
app.post("/api/chat", async (req, res) => {

    console.log("\nChat request received.");

    const message = req.body.message;
    const history = req.body.history;

    if (!message || !message.trim()) {
        res.status(400).json({
            error: "Message is required."
        });
        return;
    }

    try {
        const previousMessages = Array.isArray(history)
            ? history.map((item: { sender: string; text: string }) =>
                `${item.sender}: ${item.text}`
            ).join("\n")
            : "";

        const prompt = `
            You are an AI CV Coach for a website called Bridge.

            Help users:
            - Improve their CVs.
            - Understand career skills.
            - Prepare for job applications.
            - Get career advice.

            Remember information provided earlier in the conversation.
            Do not invent information about the user's CV.

            Keep your answers helpful, natural and clear.
            Respond in the same language used by the user.

            Conversation so far:
            ${previousMessages}

            User: ${message}

            AI:
        `;

        const reply = await askOllama(prompt);

        if (!reply) {
            throw new Error("Ollama returned an empty response.");
        }

        res.json({
            reply: reply
        });

        console.log("Chat response sent.");

    } catch (error) {
        console.error("Chat error:", error);

        res.status(500).json({
            error: "Failed to generate AI response."
        });
    }
});

// START SERVER
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});