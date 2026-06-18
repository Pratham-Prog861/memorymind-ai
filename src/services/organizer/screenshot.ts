import { scanScreenshotCandidates, getAssetOcr } from "../immich/assets";
import { classifyScreenshots, ScreenshotClassifyResult } from "../gemini/classify";

export interface OrganizeProgressUpdate {
  step: "scanning" | "ocr" | "classifying" | "saving" | "done";
  progress: number;
  message: string;
}

export interface OrganizeResult {
  processed: number;
  classifications: ScreenshotClassifyResult["classifications"];
}

/**
 * Run the screenshot organizer workflow:
 * 1. Scan for candidates in the Immich library.
 * 2. Fetch OCR text for each screenshot.
 * 3. Batch them and send to Gemini for classification.
 */
export async function runScreenshotOrganizer(
  onProgress?: (update: OrganizeProgressUpdate) => void
): Promise<OrganizeResult> {
  onProgress?.({
    step: "scanning",
    progress: 10,
    message: "Scanning Immich library for screenshot candidates...",
  });

  // Get candidates (limit to latest 100 screenshots to keep the UI quick and token usage reasonable)
  const candidates = await scanScreenshotCandidates(150);

  if (candidates.length === 0) {
    onProgress?.({
      step: "done",
      progress: 100,
      message: "Scan completed. No screenshots detected in library.",
    });
    return { processed: 0, classifications: [] };
  }

  onProgress?.({
    step: "ocr",
    progress: 25,
    message: `Found ${candidates.length} screenshot(s). Extracting OCR text...`,
  });

  const screenshotsWithOcr: { id: string; originalFileName: string; localDateTime: string; ocrText: string }[] = [];
  
  // Extract OCR text from candidates
  for (let i = 0; i < candidates.length; i++) {
    const asset = candidates[i];
    const ocrProgress = 25 + Math.round((i / candidates.length) * 35); // 25% to 60%
    
    onProgress?.({
      step: "ocr",
      progress: ocrProgress,
      message: `Extracting text from: ${asset.originalFileName} (${i + 1}/${candidates.length})`,
    });

    const ocrText = await getAssetOcr(asset.id);
    screenshotsWithOcr.push({
      id: asset.id,
      originalFileName: asset.originalFileName,
      localDateTime: asset.localDateTime,
      ocrText: ocrText || "",
    });
  }

  onProgress?.({
    step: "classifying",
    progress: 65,
    message: "Classifying screenshots using Gemini 2.5 Flash...",
  });

  const classifications: ScreenshotClassifyResult["classifications"] = [];
  const batchSize = 15; // Process in batches of 15 to fit within context/token guidelines

  for (let i = 0; i < screenshotsWithOcr.length; i += batchSize) {
    const batch = screenshotsWithOcr.slice(i, i + batchSize);
    const batchProgress = 65 + Math.round((i / screenshotsWithOcr.length) * 20); // 65% to 85%
    
    onProgress?.({
      step: "classifying",
      progress: batchProgress,
      message: `Analyzing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(screenshotsWithOcr.length / batchSize)}...`,
    });

    const result = await classifyScreenshots(batch);
    classifications.push(...result.classifications);
  }

  return {
    processed: screenshotsWithOcr.length,
    classifications,
  };
}
