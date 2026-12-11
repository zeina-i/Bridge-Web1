import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// OLLAMA REQUEST FUNCTION
async function askOllama(prompt: string, format?: object) {
    console.log("Generating AI response...");

    const response = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            model: "qwen3:8b",
            prompt,
            stream: false,
            // only applied to the JSON request
            ...(format && { format, options: { temperature: 0.2, num_ctx: 8192 } })
        })
    });

    if (!response.ok) throw new Error(await response.text());

    const data = await response.json();
    return data.response;
}

// CV ANALYSIS ROUTE
app.post("/api/analyze-cv", async (req, res) => {
    console.log("\nCV analysis request received.");

    const cvText = req.body.cvText;

    if (!cvText) {
        res.status(400).json({ error: "CV text is required." });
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

        res.json({ analysis });
        console.log("CV analysis response sent.");
    } catch (error) {
        console.error("CV analysis error:", error);
        res.status(500).json({ error: "Failed to analyze CV." });
    }
});

// AI CHAT ROUTE
app.post("/api/chat", async (req, res) => {
    console.log("\nChat request received.");

    const { message, history } = req.body;

    if (!message || !message.trim()) {
        res.status(400).json({ error: "Message is required." });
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

        if (!reply) throw new Error("Ollama returned an empty response.");

        res.json({ reply });
        console.log("Chat response sent.");
    } catch (error) {
        console.error("Chat error:", error);
        res.status(500).json({ error: "Failed to generate AI response." });
    }
});

// SKILL GAP ROUTE
const text = { type: "string" };
const list = (items: object) => ({ type: "array", items });
const object = (properties: Record<string, object>) => ({
    type: "object",
    properties,
    required: Object.keys(properties)
});

const planSchema = object({
    skills: list(object({
        title: text,
        level: { type: "string", enum: ["none", "basic", "good", "strong"] },
        evidence: text,
        weeks: { type: "integer" },
        tasks: list(text)
    }))
});

const levels = {
    none:   { percentage: 0,  color: "#F9A8D4" },
    basic:  { percentage: 40, color: "#F9A8D4" },
    good:   { percentage: 70, color: "#D8B4FE" },
    strong: { percentage: 90, color: "#67E8F9" }
};

type AiSkill = {
    title: string;
    level: keyof typeof levels;
    evidence: string;
    weeks: number;
    tasks: string[];
};

app.post("/api/skill-gap", async (req, res) => {
    console.log("\nSkill gap request received.");

    const { cvText, job, preferences } = req.body;

    if (!cvText || !job) {
        res.status(400).json({ error: "CV text and job are required." });
        return;
    }

    try {
        const prompt = `
            You are a career coach. Target job: ${job}
            User preferences: ${JSON.stringify(preferences ?? {})}

            1. List 8 to 12 different skills this job needs.
            2. Set level for each skill using only the CV:
               none = not mentioned
               basic = listed or studied, no project
               good = used in a project
               strong = used in work or several projects
               Put the proof from the CV in evidence, otherwise leave it empty.
            3. For each skill with level none or basic, give 2 or 3 short tasks
               to learn it and the number of weeks, considering the user preferences.
               For good or strong skills, use 0 weeks and an empty tasks list.

            Write in Arabic, but keep technology names in English.

            CV:
            ${cvText}
        `;

        const plan = JSON.parse(await askOllama(prompt, planSchema));

        const skills = (plan.skills as AiSkill[]).map(s => ({ ...s, ...levels[s.level] }));

        // one checklist for every weak skill
        const steps = skills
            .filter(s => s.percentage < 70)
            .map(s => ({ skill: s.title, title: s.title, weeks: s.weeks, tasks: s.tasks }));

        const owned = skills.filter(s => s.percentage >= 70).length;
        const match = skills.length ? Math.round(owned / skills.length * 100) : 0;

        res.json({ skills, steps, match });
        console.log("Skill gap response sent.");
    } catch (error) {
        console.error("Skill gap error:", error);
        res.status(500).json({ error: "Failed to build the plan." });
    }
});

// START SERVER
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});