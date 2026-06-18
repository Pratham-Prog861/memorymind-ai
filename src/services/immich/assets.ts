import { immichFetch } from "./client";
import { ImmichAsset } from "@/types/asset";

/**
 * Fetch assets using search/metadata filter (Immich's standard way to list assets).
 */
export async function listAssets(filters: Record<string, any> = {}, page = 1, size = 100): Promise<ImmichAsset[]> {
  const response = await immichFetch("/search/metadata", {
    method: "POST",
    body: JSON.stringify({
      ...filters,
      page,
      size,
    }),
  });
  const data = await response.json();
  // Immich API returns search metadata wrapped in: { assets: { items: Asset[] } }
  if (data && data.assets && Array.isArray(data.assets.items)) {
    return data.assets.items;
  }
  if (Array.isArray(data)) {
    return data;
  }
  return [];
}

/**
 * Retrieve a specific asset's details by ID.
 */
export async function getAssetById(id: string): Promise<ImmichAsset> {
  const response = await immichFetch(`/assets/${id}`);
  return response.json();
}

/**
 * Fetches the binary data for an asset's thumbnail.
 */
export async function getAssetThumbnailResponse(id: string, size: "thumbnail" | "preview" = "thumbnail"): Promise<Response> {
  return immichFetch(`/assets/${id}/thumbnail?size=${size}`);
}

/**
 * Fetches the binary data for the original asset.
 */
export async function getAssetOriginalResponse(id: string): Promise<Response> {
  return immichFetch(`/assets/${id}/original`);
}

/**
 * Fetches OCR text for a given asset.
 */
export async function getAssetOcr(id: string): Promise<string> {
  try {
    const response = await immichFetch(`/assets/${id}/ocr`);
    const data = await response.json() as { text?: string };
    return data.text || "";
  } catch (error) {
    console.error(`Error fetching OCR for asset ${id}:`, error);
    return "";
  }
}

/**
 * Scan the library for screenshots.
 * We fetch the latest 500 assets and filter them based on:
 * 1. Filename containing "screenshot" or "Screenshot"
 * 2. MIME type of image/png and no camera make/model (common for screenshots)
 */
export async function scanScreenshotCandidates(limit = 200): Promise<ImmichAsset[]> {
  // Fetch a batch of assets
  const assets = await listAssets({ type: "IMAGE" }, 1, limit);
  
  return assets.filter((asset) => {
    const nameLower = asset.originalFileName.toLowerCase();
    if (nameLower.includes("screenshot") || nameLower.includes("screen_shot") || nameLower.includes("screen-shot")) {
      return true;
    }
    
    // Check if it's a PNG without EXIF camera make/model
    const isPng = nameLower.endsWith(".png");
    const hasCameraInfo = asset.exifInfo?.make || asset.exifInfo?.model;
    if (isPng && !hasCameraInfo) {
      return true;
    }
    
    return false;
  });
}

/**
 * Retrieve statistics for dashboard widgets
 */
export interface LibraryStats {
  totalAssets: number;
  totalAlbums: number;
  screenshotsCount: number;
}

export async function getLibraryStats(): Promise<LibraryStats> {
  try {
    // Get stats from Immich statistics endpoint
    const statsResponse = await immichFetch("/assets/statistics");
    const stats = await statsResponse.json() as { images?: number; videos?: number; total?: number };
    const totalAssets = stats.total || (stats.images || 0) + (stats.videos || 0);

    // Get albums count
    const albumsResponse = await immichFetch("/albums");
    const albums = await albumsResponse.json() as any[];
    const totalAlbums = albums.length;

    // Scan for screenshots to count them
    const screenshots = await scanScreenshotCandidates(300);
    const screenshotsCount = screenshots.length;

    return {
      totalAssets,
      totalAlbums,
      screenshotsCount,
    };
  } catch (error) {
    console.error("Failed to fetch library stats:", error);
    return {
      totalAssets: 0,
      totalAlbums: 0,
      screenshotsCount: 0,
    };
  }
}

/**
 * Upload an image or video file directly to the Immich server library.
 */
export async function uploadAsset(
  file: File,
  deviceId = "memorymind-web"
): Promise<{ id: string }> {
  const formData = new FormData();
  formData.append("assetData", file);

  // Generate a unique deviceAssetId to satisfy Immich's uniqueness check
  const deviceAssetId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  formData.append("deviceAssetId", deviceAssetId);
  formData.append("deviceId", deviceId);
  
  // Set date properties from file metadata
  const fileDate = new Date(file.lastModified || Date.now()).toISOString();
  formData.append("fileCreatedAt", fileDate);
  formData.append("fileModifiedAt", fileDate);

  const response = await immichFetch("/assets", {
    method: "POST",
    body: formData,
  });

  return response.json();
}
