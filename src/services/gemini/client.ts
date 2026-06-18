import { GoogleGenAI } from "@google/genai";
import { getEnv } from "@/lib/env";

export function getGeminiClient() {
  const envResult = getEnv();
  
  if (!envResult.success) {
    const errors = envResult.error.flatten().fieldErrors;
    if (errors.GEMINI_API_KEY) {
      throw new Error("Gemini API Key is missing. Please set GEMINI_API_KEY in your environment.");
    }
  }

  const apiKey = process.env.GEMINI_API_KEY || "";
  
  if (!apiKey) {
    throw new Error("Gemini API Key is missing. Please set GEMINI_API_KEY.");
  }

  return new GoogleGenAI({ apiKey });
}
