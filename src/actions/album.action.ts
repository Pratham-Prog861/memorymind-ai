"use server";

import { listAssets } from "@/services/immich/assets";
import { selectAssetsForAlbum } from "@/services/gemini/classify";
import { createAlbum, addAssetsToAlbum, listAlbums } from "@/services/immich/albums";
import { CreateAlbumInput } from "@/lib/validators";

export interface AlbumActionResponse {
  albumId: string;
  albumName: string;
  addedCount: number;
  description: string;
}

/**
 * Server Action for AI-based album creation from natural language.
 */
export async function createAIAlbumAction(command: string): Promise<AlbumActionResponse> {
  if (!command.trim()) {
    throw new Error("Command is required to generate album.");
  }

  try {
    // 1. Fetch assets to classify
    const assets = await listAssets({ type: "IMAGE" }, 1, 300);

    const assetMetadataList = assets.map((a) => ({
      id: a.id,
      filename: a.originalFileName,
      localDateTime: a.localDateTime,
      city: a.exifInfo?.city || null,
      country: a.exifInfo?.country || null,
    }));

    // 2. Classify with Gemini
    const selection = await selectAssetsForAlbum(command, assetMetadataList);

    // 3. Create album in Immich
    const albumRes = await createAlbum(
      selection.albumName,
      selection.description || `AI Organized Album for "${command}"`
    );

    // 4. Link assets to album
    let addedCount = 0;
    if (selection.matchingAssetIds.length > 0) {
      const validAssetIds = selection.matchingAssetIds.filter((id) =>
        assets.some((a) => a.id === id)
      );

      if (validAssetIds.length > 0) {
        await addAssetsToAlbum(albumRes.id, validAssetIds);
        addedCount = validAssetIds.length;
      }
    }

    return {
      albumId: albumRes.id,
      albumName: selection.albumName,
      addedCount,
      description: selection.description || "",
    };
  } catch (error: any) {
    console.error("Failed in createAIAlbumAction:", error);
    throw new Error(error.message || "Failed to create album using AI.");
  }
}

/**
 * Server Action for manual album creation (without AI search/selection).
 */
export async function createManualAlbumAction(
  albumName: string,
  description?: string
): Promise<{ id: string; albumName: string }> {
  try {
    const album = await createAlbum(albumName, description);
    return {
      id: album.id,
      albumName: album.albumName,
    };
  } catch (error: any) {
    console.error("Failed in createManualAlbumAction:", error);
    throw new Error(error.message || "Failed to create album manually.");
  }
}
