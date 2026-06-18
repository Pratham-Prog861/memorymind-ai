import { immichFetch } from "./client";
import { ImmichAsset } from "@/types/asset";

/**
 * Execute Immich Smart Search (Semantic/CLIP Search)
 */
export async function smartSearch(
  query: string,
  filters: Record<string, any> = {},
  page = 1,
  size = 100
): Promise<ImmichAsset[]> {
  const response = await immichFetch("/search/smart", {
    method: "POST",
    body: JSON.stringify({
      query,
      ...filters,
      page,
      size,
    }),
  });
  const data = await response.json();
  if (data && data.assets && Array.isArray(data.assets.items)) {
    return data.assets.items;
  }
  if (Array.isArray(data)) {
    return data;
  }
  return [];
}
