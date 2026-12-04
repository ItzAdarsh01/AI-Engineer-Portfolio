import Groq from "groq-sdk";

export default function createGroqClient() {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY is not configured");
    return new Groq({ apiKey });
}
