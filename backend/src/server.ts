import { GoogleGenAI } from "@google/genai";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";


dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test route
app.get("/api/health", (req, res) => {
    res.json({
        message: "Backend server is running!"
    });
});

// Start server
const PORT = 5000;

app.post("/api/analyze-cv", async (req, res) => {

    const cvText = req.body.cvText;

    if (!cvText) {
        res.status(400).json({
            error: "CV text is required."
        });
        return;
    }

    try {
        const interaction = await ai.interactions.create({
            model: "gemini-3.8-flash",
            input: `Analyze this CV and provide feedback:

            ${cvText}`
        });

        res.json({
            analysis: interaction.output_text
        });

    } catch (error) {
        console.error("Gemini error:", error);

        res.status(500).json({
            error: "Failed to analyze CV."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.get("/api/health", (req, res) => {
    res.json({
        message: "Backend server is running!"
    });
});

