import { immichFetch } from "./client";
import { ImmichAlbum, CreateAlbumResponse } from "@/types/album";

/**
 * Retrieve all albums.
 */
export async function listAlbums(): Promise<ImmichAlbum[]> {
  const response = await immichFetch("/albums");
  return response.json();
}

/**
 * Retrieve detailed info about an album, including its assets.
 */
export async function getAlbumById(id: string): Promise<ImmichAlbum> {
  const response = await immichFetch(`/albums/${id}`);
  return response.json();
}

/**
 * Create a new album in Immich.
 */
export async function createAlbum(
  albumName: string,
  description?: string,
  assetIds: string[] = []
): Promise<CreateAlbumResponse> {
  const body: Record<string, any> = {
    albumName,
  };
  if (description) {
    body.description = description;
  }
  if (assetIds.length > 0) {
    body.assetIds = assetIds;
  }

  const response = await immichFetch("/albums", {
    method: "POST",
    body: JSON.stringify(body),
  });

  return response.json();
}

/**
 * Add assets to an existing album.
 */
export async function addAssetsToAlbum(albumId: string, assetIds: string[]): Promise<{ id: string; success: boolean }[]> {
  if (assetIds.length === 0) return [];

  const response = await immichFetch(`/albums/${albumId}/assets`, {
    method: "PUT",
    body: JSON.stringify({
      ids: assetIds,
    }),
  });

  return response.json();
}

/**
 * Helper to get recently created albums
 */
export async function getRecentAlbums(limit = 4): Promise<ImmichAlbum[]> {
  const albums = await listAlbums();
  // Sort by createdAt descending
  return albums
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}
