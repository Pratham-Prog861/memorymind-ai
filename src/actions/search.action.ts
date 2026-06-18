"use server";

import { parseSearchQuery } from "@/services/gemini/search";
import { smartSearch } from "@/services/immich/search";
import { listAssets } from "@/services/immich/assets";
import { ImmichAsset } from "@/types/asset";

/**
 * Server Action for executing AI search directly.
 */
export async function searchAssetsAction(query: string): Promise<ImmichAsset[]> {
  if (!query.trim()) return [];

  try {
    const intent = await parseSearchQuery(query);
    
    const cleanFilters: Record<string, any> = {};
    if (intent.filters) {
      Object.entries(intent.filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined) {
          cleanFilters[key] = val;
        }
      });
    }

    if (intent.type === "smart" && intent.smartQuery) {
      return await smartSearch(intent.smartQuery, cleanFilters, 1, 100);
    } else {
      return await listAssets(cleanFilters, 1, 100);
    }
  } catch (error) {
    console.error("Failed in searchAssetsAction:", error);
    throw new Error("AI Search action failed. Make sure Immich and Gemini credentials are set.");
  }
}
