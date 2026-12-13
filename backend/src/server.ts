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

<<<<<<< HEAD
    const { message, history, cvText } = req.body;
=======
    const { message, history } = req.body;
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22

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

<<<<<<< HEAD
            User's CV:
            ${cvText ?? "Not provided yet."}

=======
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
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

<<<<<<< HEAD
// SCHEMA HELPERS
=======
// SKILL GAP ROUTE
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
const text = { type: "string" };
const list = (items: object) => ({ type: "array", items });
const object = (properties: Record<string, object>) => ({
    type: "object",
    properties,
    required: Object.keys(properties)
});

<<<<<<< HEAD
// SKILL GAP ROUTE
=======
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
const planSchema = object({
    skills: list(object({
        title: text,
        level: { type: "string", enum: ["none", "basic", "good", "strong"] },
<<<<<<< HEAD
        evidence: text
    }))
});

const tasksSchema = object({
    plans: list(object({
        skill: text,
=======
        evidence: text,
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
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
<<<<<<< HEAD
=======
    weeks: number;
    tasks: string[];
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
};

app.post("/api/skill-gap", async (req, res) => {
    console.log("\nSkill gap request received.");

    const { cvText, job, preferences } = req.body;

    if (!cvText || !job) {
        res.status(400).json({ error: "CV text and job are required." });
        return;
    }

    try {
<<<<<<< HEAD
        // step 1: rate the skills
        const prompt = `
            You are a career coach. Target job: ${job}

            1. List 8 to 10 distinct skills this job needs. No overlapping skills.
=======
        const prompt = `
            You are a career coach. Target job: ${job}
            User preferences: ${JSON.stringify(preferences ?? {})}

            1. List 8 to 12 different skills this job needs.
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
            2. Set level for each skill using only the CV:
               none = not mentioned
               basic = listed or studied, no project
               good = used in a project
               strong = used in work or several projects
               Put the proof from the CV in evidence, otherwise leave it empty.
<<<<<<< HEAD
=======
            3. For each skill with level none or basic, give 2 or 3 short tasks
               to learn it and the number of weeks, considering the user preferences.
               For good or strong skills, use 0 weeks and an empty tasks list.
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22

            Write in Arabic, but keep technology names in English.

            CV:
            ${cvText}
        `;

        const plan = JSON.parse(await askOllama(prompt, planSchema));

        const skills = (plan.skills as AiSkill[]).map(s => ({ ...s, ...levels[s.level] }));
<<<<<<< HEAD
        const weak = skills.filter(s => s.percentage < 70);

        // step 2: write a learning plan for the weak skills
        let plans: { skill: string; weeks: number; tasks: string[] }[] = [];

        if (weak.length) {
            const tasksPrompt = `
                Target job: ${job}
                User preferences: ${JSON.stringify(preferences ?? {})}

                For EACH of these skills, write a learning plan:
                ${weak.map(s => s.title).join(", ")}

                Rules:
                - weeks: a whole number from 1 to 8.
                - tasks: exactly 3 short, concrete tasks. Never leave tasks empty.
                - skill: copy the skill name exactly.

                Write in Arabic, but keep technology names in English.
            `;

            plans = JSON.parse(await askOllama(tasksPrompt, tasksSchema)).plans;
        }

        // one checklist for every weak skill
        const steps = weak.map(s => {
            const found = plans.find(p => p.skill === s.title);
            return {
                skill: s.title,
                title: s.title,
                weeks: Math.max(found?.weeks ?? 2, 1),
                tasks: found?.tasks?.length
                    ? found.tasks
                    : ["ابدأ بالأساسيات", "ابنِ مشروعاً صغيراً", "راجع ما تعلمته"]
            };
        });
=======

        // one checklist for every weak skill
        const steps = skills
            .filter(s => s.percentage < 70)
            .map(s => ({ skill: s.title, title: s.title, weeks: s.weeks, tasks: s.tasks }));
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22

        const owned = skills.filter(s => s.percentage >= 70).length;
        const match = skills.length ? Math.round(owned / skills.length * 100) : 0;

        res.json({ skills, steps, match });
        console.log("Skill gap response sent.");
    } catch (error) {
        console.error("Skill gap error:", error);
        res.status(500).json({ error: "Failed to build the plan." });
    }
});

// CV REPORT ROUTE
const reportSchema = object({
    header: text,
    summary: text,
    ats: { type: "integer" },
    language: { type: "integer" },
    keywords: { type: "integer" },
    projects: { type: "integer" },
    strengths: list(object({ header: text, text })),
    recommendations: list(object({
        header: text,
        text,
        urgency: { type: "string", enum: ["high", "medium"] }
    }))
});

app.post("/api/cv-report", async (req, res) => {
<<<<<<< HEAD
    console.log("\nCV report request received.");

=======
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
    const { cvText } = req.body;

    if (!cvText) {
        res.status(400).json({ error: "CV text is required." });
        return;
    }

<<<<<<< HEAD
    try {
        const prompt = `
            You are a professional CV coach. Analyze this CV.
            Give a short header and summary.
            Score ats, language, keywords and projects from 0 to 100.
            List 2 or 3 strengths and 2 or 3 recommendations.
            Do not invent information that is not in the CV.
            Write in Arabic, but keep technology names in English.

            CV:
            ${cvText}
        `;

        const report = JSON.parse(await askOllama(prompt, reportSchema));

        const stats = [
            { title: "توافق ATS", percentage: report.ats, color: "#67E8F9" },
            { title: "الصياغة اللغوية", percentage: report.language, color: "#D8B4FE" },
            { title: "الكلمات التقنية", percentage: report.keywords, color: "#F9A8D4" },
            { title: "اكتمال المشاريع", percentage: report.projects, color: "#06B6D4" }
        ];
        const percent = Math.round(stats.reduce((sum, s) => sum + s.percentage, 0) / stats.length);

        res.json({
            analysis: { percent, icon: "verified", header: report.header, text: report.summary, stats },
            strengths: report.strengths.map((s: { header: string, text: string }) =>
                ({ ...s, icon: "code" })),
            recommendations: report.recommendations.map((r: { header: string, text: string, urgency: string }) => ({
                icon: "terminal",
                header: r.header,
                text: r.text,
                urgency: r.urgency === "high" ? "أولوية عليا" : "أولوية متوسطة"
            }))
        });
        console.log("CV report sent.");
    } catch (error) {
        console.error("CV report error:", error);
        res.status(500).json({ error: "Failed to build the report." });
    }
=======
    const prompt = `
        You are a professional CV coach. Analyze this CV.
        Give a short header and summary.
        Score ats, language, keywords and projects from 0 to 100.
        List 2 or 3 strengths and 2 or 3 recommendations.
        Do not invent information that is not in the CV.
        Write in Arabic, but keep technology names in English.

        CV:
        ${cvText}
    `;

    const report = JSON.parse(await askOllama(prompt, reportSchema));

    const stats = [
        { title: "توافق ATS", percentage: report.ats, color: "#67E8F9" },
        { title: "الصياغة اللغوية", percentage: report.language, color: "#D8B4FE" },
        { title: "الكلمات التقنية", percentage: report.keywords, color: "#F9A8D4" },
        { title: "اكتمال المشاريع", percentage: report.projects, color: "#06B6D4" }
    ];
    const percent = Math.round(stats.reduce((sum, s) => sum + s.percentage, 0) / stats.length);

    res.json({
        analysis: { percent, icon: "verified", header: report.header, text: report.summary, stats },
        strengths: report.strengths.map((s: { header: string, text: string }) =>
            ({ ...s, icon: "code" })),
        recommendations: report.recommendations.map((r: { header: string, text: string, urgency: string }) => ({
            icon: "terminal",
            header: r.header,
            text: r.text,
            urgency: r.urgency === "high" ? "أولوية عليا" : "أولوية متوسطة",
            BGcolor: "#D8B4FE",
            color: "#4C1D95",
            buttonIcon: "visibility",
            buttonText: "معاينة التوصية"
        }))
    });
>>>>>>> aa85b5b108c3aa12bf9bd69d441dc12344bbaf22
});

// START SERVER
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});