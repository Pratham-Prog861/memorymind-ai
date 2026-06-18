import { getGeminiClient } from "./client";
import { ALBUM_CREATION_PROMPT, SCREENSHOT_CLASSIFIER_PROMPT } from "@/config/prompts";

export interface ScreenshotClassifyResult {
  classifications: {
    assetId: string;
    category: "banking" | "shopping" | "certificates" | "job-applications" | "interview-calls" | "study-material" | null;
  }[];
}

export interface AlbumClassifyResult {
  albumName: string;
  description: string;
  matchingAssetIds: string[];
}

/**
 * Classify a list of screenshots based on their file details and OCR text.
 */
export async function classifyScreenshots(
  screenshots: { id: string; originalFileName: string; localDateTime: string; ocrText: string }[]
): Promise<ScreenshotClassifyResult> {
  if (screenshots.length === 0) {
    return { classifications: [] };
  }

  const ai = getGeminiClient();

  // Compress screenshots info to avoid blowing up context window unnecessarily
  const formattedInput = screenshots.map((s) => ({
    id: s.id,
    filename: s.originalFileName,
    dateTime: s.localDateTime,
    // Limit OCR snippet length to protect context size
    ocrText: s.ocrText.substring(0, 1000).replace(/\n+/g, " "),
  }));

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Below is the list of screenshots to classify:\n\n${JSON.stringify(formattedInput, null, 2)}`,
    config: {
      systemInstruction: SCREENSHOT_CLASSIFIER_PROMPT,
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response returned by Gemini for screenshot classification.");
  }

  try {
    return JSON.parse(text) as ScreenshotClassifyResult;
  } catch (error) {
    console.error("Failed to parse classification JSON from Gemini. Raw text:", text);
    throw new Error("Invalid classification JSON returned by Gemini.");
  }
}

/**
 * Filter and select matching assets for a user's natural language album command.
 */
export async function selectAssetsForAlbum(
  command: string,
  assets: { id: string; filename: string; localDateTime: string; city: string | null; country: string | null }[]
): Promise<AlbumClassifyResult> {
  if (assets.length === 0) {
    return { albumName: "New Album", description: "", matchingAssetIds: [] };
  }

  const ai = getGeminiClient();

  const formattedInput = assets.map((a) => ({
    id: a.id,
    filename: a.filename,
    localDateTime: a.localDateTime,
    city: a.city,
    country: a.country,
  }));

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Album instructions: "${command}"\nCandidate assets in user library:\n\n${JSON.stringify(formattedInput, null, 2)}`,
    config: {
      systemInstruction: ALBUM_CREATION_PROMPT,
      responseMimeType: "application/json",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response returned by Gemini for album asset selection.");
  }

  try {
    return JSON.parse(text) as AlbumClassifyResult;
  } catch (error) {
    console.error("Failed to parse album selector JSON from Gemini. Raw text:", text);
    throw new Error("Invalid album selection JSON returned by Gemini.");
  }
}
