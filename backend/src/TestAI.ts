import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function main() {
    console.log("1. Starting test...");

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("API key was not loaded!");
    }

    console.log("2. API key loaded!");

    const ai = new GoogleGenAI({ apiKey });

    console.log("3. Sending request to Gemini...");

    const interaction = await ai.interactions.create({
        model: "gemini-3.8-flash",
        input: "Explain what an AI CV Coach does in three sentences.",
    });

    console.log("4. Gemini responded!");
    console.log(interaction.output_text);
}

main().catch((error) => {
    console.error("TEST FAILED:");
    console.error(error);
});