import { listAlbums, createAlbum, addAssetsToAlbum } from "../immich/albums";
import { SCREENSHOT_CATEGORIES } from "@/lib/constants";
import { ScreenshotClassifyResult } from "../gemini/classify";

export interface OrganizeSavingSummary {
  category: string;
  albumId: string;
  addedCount: number;
  isNew: boolean;
}

/**
 * Group classified screenshots and add them to Immich albums.
 * Creates category albums if they don't exist, and adds the assets.
 */
export async function saveClassifiedScreenshots(
  classifications: ScreenshotClassifyResult["classifications"],
  onProgress?: (progress: number, message: string) => void
): Promise<OrganizeSavingSummary[]> {
  onProgress?.(85, "Saving classifications. Mapping categories to albums...");

  // Group asset IDs by category
  const groupedAssets: Record<string, string[]> = {};
  for (const item of classifications) {
    if (item.category) {
      if (!groupedAssets[item.category]) {
        groupedAssets[item.category] = [];
      }
      groupedAssets[item.category].push(item.assetId);
    }
  }

  // Retrieve current albums
  const existingAlbums = await listAlbums();
  const summary: OrganizeSavingSummary[] = [];

  const categoriesToProcess = Object.keys(groupedAssets);
  
  for (let i = 0; i < categoriesToProcess.length; i++) {
    const catId = categoriesToProcess[i];
    const assetIds = groupedAssets[catId];
    if (assetIds.length === 0) continue;

    // Find category metadata
    const categoryMeta = SCREENSHOT_CATEGORIES.find((c) => c.id === catId);
    const albumName = categoryMeta ? categoryMeta.name : catId.charAt(0).toUpperCase() + catId.slice(1);
    const description = categoryMeta?.description || `AI Organized screenshots for ${albumName}`;

    const saveProgress = 85 + Math.round((i / categoriesToProcess.length) * 12); // 85% to 97%
    onProgress?.(saveProgress, `Saving ${assetIds.length} item(s) to "${albumName}" album...`);

    // Find or create album
    let album = existingAlbums.find(
      (a) => a.albumName.toLowerCase() === albumName.toLowerCase()
    );
    let isNew = false;
    let albumId = "";

    if (album) {
      albumId = album.id;
    } else {
      const newAlbum = await createAlbum(albumName, description);
      albumId = newAlbum.id;
      isNew = true;
    }

    // Add assets to album
    await addAssetsToAlbum(albumId, assetIds);

    summary.push({
      category: albumName,
      albumId,
      addedCount: assetIds.length,
      isNew,
    });
  }

  onProgress?.(100, "Successfully organized screenshots!");
  return summary;
}
