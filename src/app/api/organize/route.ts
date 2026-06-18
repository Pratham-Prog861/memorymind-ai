import { NextRequest } from "next/server";
import { runScreenshotOrganizer } from "@/services/organizer/screenshot";
import { saveClassifiedScreenshots } from "@/services/organizer/albums";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const sendUpdate = (step: string, progress: number, message: string, summary?: any) => {
        const payload = JSON.stringify({ step, progress, message, summary });
        controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
      };

      try {
        // 1. Scan, extract OCR, and classify screenshots
        const organizerResult = await runScreenshotOrganizer((update) => {
          sendUpdate(update.step, update.progress, update.message);
        });

        if (organizerResult.processed === 0) {
          sendUpdate("done", 100, "No screenshots found to organize.", []);
          controller.close();
          return;
        }

        // 2. Create albums and save screenshots to them
        const saveSummary = await saveClassifiedScreenshots(
          organizerResult.classifications,
          (progress, message) => {
            sendUpdate("saving", progress, message);
          }
        );

        // 3. Mark the stream as done and pass the summary
        sendUpdate("done", 100, "Screenshot organization complete!", saveSummary);
        controller.close();
      } catch (error: any) {
        console.error("Error in screenshot organize stream:", error);
        const errorPayload = JSON.stringify({
          step: "error",
          progress: 0,
          message: error.message || "An unexpected error occurred during organization.",
        });
        controller.enqueue(encoder.encode(`data: ${errorPayload}\n\n`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
    },
  });
}
