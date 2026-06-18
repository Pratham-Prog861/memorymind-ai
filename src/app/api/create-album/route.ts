import { NextResponse, NextRequest } from "next/server";
import { createAlbumSchema } from "@/lib/validators";
import { listAssets } from "@/services/immich/assets";
import { selectAssetsForAlbum } from "@/services/gemini/classify";
import { createAlbum, addAssetsToAlbum } from "@/services/immich/albums";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createAlbumSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid command input. Command is required." },
        { status: 400 }
      );
    }

    const { command } = parsed.data;

    // Fetch latest assets (limit to 300 images to make scanning fast and fit in prompt limits)
    const assets = await listAssets({ type: "IMAGE" }, 1, 300);

    const assetMetadataList = assets.map((a) => ({
      id: a.id,
      filename: a.originalFileName,
      localDateTime: a.localDateTime,
      city: a.exifInfo?.city || null,
      country: a.exifInfo?.country || null,
    }));

    // 1. Invoke Gemini to select assets and name the album
    const aiSelection = await selectAssetsForAlbum(command, assetMetadataList);

    // 2. Create the album in Immich
    const albumRes = await createAlbum(
      aiSelection.albumName,
      aiSelection.description || `AI Album generated for command: "${command}"`
    );

    // 3. Add selected assets to the newly created album
    if (aiSelection.matchingAssetIds.length > 0) {
      // Filter out any IDs Gemini returned that aren't in our actual assets list (hallucination guard)
      const validAssetIds = aiSelection.matchingAssetIds.filter((id) =>
        assets.some((a) => a.id === id)
      );

      if (validAssetIds.length > 0) {
        await addAssetsToAlbum(albumRes.id, validAssetIds);
      }
    }

    return NextResponse.json({
      albumId: albumRes.id,
      albumName: aiSelection.albumName,
      addedCount: aiSelection.matchingAssetIds.length,
      description: aiSelection.description,
    });
  } catch (error: any) {
    console.error("AI Album creation API Route error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during AI Album creation." },
      { status: 500 }
    );
  }
}
