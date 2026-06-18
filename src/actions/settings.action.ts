"use server";

import { getLibraryStats } from "@/services/immich/assets";
import { getGeminiClient } from "@/services/gemini/client";

export interface ConnectionStatus {
  immich: boolean;
  immichError: string;
  gemini: boolean;
  geminiError: string;
}

/**
 * Health check action to verify communication with Immich and Gemini.
 */
export async function verifyConnectionAction(): Promise<ConnectionStatus> {
  const status: ConnectionStatus = {
    immich: false,
    immichError: "",
    gemini: false,
    geminiError: "",
  };

  // 1. Verify Immich API Connectivity
  try {
    // Calling getLibraryStats executes an authenticated GET request to Immich
    await getLibraryStats();
    status.immich = true;
  } catch (error: any) {
    console.error("Health Check: Immich connection failed:", error);
    status.immichError = error.message || "Failed to reach Immich API. Check URL and Key.";
  }

  // 2. Verify Gemini API Connectivity
  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Reply with 'OK' only.",
    });

    if (response.text && response.text.trim()) {
      status.gemini = true;
    } else {
      status.geminiError = "Received empty response from Gemini API.";
    }
  } catch (error: any) {
    console.error("Health Check: Gemini connection failed:", error);
    status.geminiError = error.message || "Gemini API Key is invalid or rate limited.";
  }

  return status;
}
