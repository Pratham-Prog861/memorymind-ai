"use server";

import { runScreenshotOrganizer } from "@/services/organizer/screenshot";
import { saveClassifiedScreenshots, OrganizeSavingSummary } from "@/services/organizer/albums";

export interface OrganizerActionResponse {
  processed: number;
  summary: OrganizeSavingSummary[];
}

/**
 * Server Action for screenshot organization (runs synchronously).
 */
export async function organizeScreenshotsAction(): Promise<OrganizerActionResponse> {
  try {
    // 1. Run screenshot OCR scanning and classification
    const runResult = await runScreenshotOrganizer();

    if (runResult.processed === 0) {
      return {
        processed: 0,
        summary: [],
      };
    }

    // 2. Place classified screenshots into their respective albums
    const summary = await saveClassifiedScreenshots(runResult.classifications);

    return {
      processed: runResult.processed,
      summary,
    };
  } catch (error: any) {
    console.error("Failed in organizeScreenshotsAction:", error);
    throw new Error(error.message || "Failed to organize screenshots.");
  }
}
