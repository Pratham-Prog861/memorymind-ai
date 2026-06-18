"use client";

import OrganizeButton from "@/components/organizer/OrganizeButton";
import CategoryCard from "@/components/organizer/CategoryCard";
import OrganizeSummary from "@/components/organizer/OrganizeSummary";
import { useOrganizer } from "@/hooks/useOrganizer";
import { SCREENSHOT_CATEGORIES } from "@/lib/constants";
import { Layers, AlertCircle, Sparkles } from "lucide-react";

export default function OrganizerPage() {
  const {
    status,
    progress,
    message,
    summary,
    startOrganizing,
    reset,
  } = useOrganizer();

  const isRunning = status === "running";
  const isFinished = status === "success" && summary !== null;
  const isError = status === "error";

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Page Header */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Layers className="size-5 text-indigo-400" />
          <span>Screenshot Organizer</span>
        </h2>
        <p className="text-sm text-zinc-500 max-w-xl">
          Clean up screenshot clutter. Gemini reads the OCR text inside your screenshots and places them automatically into matching subject-based albums.
        </p>
      </div>

      {/* Main scanning interaction workspace */}
      <div className="border border-zinc-800 bg-zinc-950/20 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-6">
        {isFinished ? (
          <OrganizeSummary summary={summary} onClose={reset} />
        ) : (
          <>
            <div className="text-center max-w-sm flex flex-col items-center">
              <span className="p-3.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4 inline-block">
                <Layers className="size-8 animate-pulse" />
              </span>
              <h3 className="text-md font-bold text-zinc-200">Organize Screenshots</h3>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                We will pull photos matching screenshot ratios and formats, run text extraction, and call Gemini 2.5 Flash to file them into folders.
              </p>
            </div>

            <OrganizeButton
              onStart={startOrganizing}
              status={status}
              progress={progress}
              message={message}
            />
          </>
        )}

        {isError && (
          <div className="w-full max-w-md flex items-start gap-2 text-xs text-rose-400 border border-rose-500/20 bg-rose-500/5 p-3.5 rounded-xl animate-in slide-in-from-top-2">
            <AlertCircle className="size-4 shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1">
              <span className="font-semibold">Scanner halted</span>
              <span>{message || "An unexpected issue occurred. Ensure your Immich instance details and Gemini API Key are active."}</span>
            </div>
          </div>
        )}
      </div>

      {/* Category Folders Grid */}
      <div className="flex flex-col gap-3 mt-4">
        <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
          <Sparkles className="size-4 text-indigo-400" />
          <span className="text-xs text-zinc-500 font-semibold tracking-wider uppercase">
            Target Folders & Categories ({SCREENSHOT_CATEGORIES.length})
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SCREENSHOT_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
