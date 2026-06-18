import { getGeminiClient } from "./client";
import { SEARCH_INTENT_PROMPT } from "@/config/prompts";
import { SearchIntent } from "@/types/search";

export async function parseSearchQuery(query: string): Promise<SearchIntent> {
  const ai = getGeminiClient();
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Analyze and parse this search query: "${query}"`,
    config: {
      systemInstruction: SEARCH_INTENT_PROMPT,
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response received from Gemini when parsing the search query.");
  }

  try {
    return JSON.parse(text) as SearchIntent;
  } catch (error) {
    console.error("Failed to parse search intent JSON from Gemini:", text, error);
    // Return a fallback smart search if JSON parsing fails
    return {
      type: "smart",
      smartQuery: query,
      filters: {},
    };
  }
}
