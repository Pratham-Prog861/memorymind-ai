import { NextResponse, NextRequest } from "next/server";
import {
  listAssets,
  getAssetThumbnailResponse,
  getAssetOriginalResponse,
  getLibraryStats,
} from "@/services/immich/assets";
import { listAlbums } from "@/services/immich/albums";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // 1. Stats Request
    if (searchParams.get("stats") === "true") {
      const stats = await getLibraryStats();
      return NextResponse.json(stats);
    }

    // 2. Albums List Request
    if (searchParams.get("albums") === "true") {
      const albumId = searchParams.get("albumId");
      if (albumId) {
        const { getAlbumById } = await import("@/services/immich/albums");
        const album = await getAlbumById(albumId);
        return NextResponse.json(album);
      }
      const albums = await listAlbums();
      return NextResponse.json(albums);
    }

    // 3. Binary Asset Proxy (Thumbnail or Original file)
    const id = searchParams.get("id");
    if (id) {
      const isOriginal = searchParams.get("original") === "true";
      const sizeParam = searchParams.get("size") as "thumbnail" | "preview" | null;
      const size = sizeParam || "thumbnail";

      let immichResponse: Response;
      if (isOriginal) {
        immichResponse = await getAssetOriginalResponse(id);
      } else {
        immichResponse = await getAssetThumbnailResponse(id, size);
      }

      // Stream the response body and preserve content type and cache headers
      const headers = new Headers();
      headers.set("Content-Type", immichResponse.headers.get("Content-Type") || "image/jpeg");
      headers.set("Cache-Control", "public, max-age=31536000, immutable"); // Cache aggressively for UI smoothness

      return new Response(immichResponse.body, {
        headers,
        status: immichResponse.status,
      });
    }

    // 4. Default: List general assets
    const page = parseInt(searchParams.get("page") || "1", 10);
    const size = parseInt(searchParams.get("size") || "50", 10);
    const assets = await listAssets({}, page, size);
    
    return NextResponse.json(assets);
  } catch (error: any) {
    console.error("Error in GET /api/assets proxy endpoint:", error);
    const status = error.status || 500;
    return NextResponse.json(
      { error: error.message || "Failed to process assets request" },
      { status }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file provided for upload" }, { status: 400 });
    }

    const { uploadAsset } = await import("@/services/immich/assets");
    const result = await uploadAsset(file);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Error in POST /api/assets upload proxy endpoint:", error);
    const status = error.status || 500;
    return NextResponse.json(
      { error: error.message || "Failed to upload asset" },
      { status }
    );
  }
}
