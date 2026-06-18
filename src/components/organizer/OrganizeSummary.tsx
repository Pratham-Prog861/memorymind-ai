"use client";

import { CheckCircle, FolderOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrganizeSummaryItem } from "@/hooks/useOrganizer";
import Link from "next/link";

interface OrganizeSummaryProps {
  summary: OrganizeSummaryItem[];
  onClose: () => void;
}

export default function OrganizeSummary({ summary, onClose }: OrganizeSummaryProps) {
  const totalOrganized = summary.reduce((acc, curr) => acc + curr.addedCount, 0);

  return (
    <div className="flex flex-col gap-5 w-full max-w-xl mx-auto border border-zinc-800 bg-zinc-950/80 rounded-2xl p-6 shadow-2xl animate-in zoom-in-95 duration-200">
      {/* Top Banner */}
      <div className="flex flex-col items-center text-center gap-3">
        <div className="size-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
          <CheckCircle className="size-6 animate-pulse" />
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-bold text-white">Scan Completed Successfully!</h3>
          <p className="text-sm text-zinc-400">
            AI processed and categorized <span className="font-semibold text-white">{totalOrganized}</span> screenshot(s).
          </p>
        </div>
      </div>

      {/* Categories table / summary list */}
      <div className="flex flex-col gap-2 mt-2">
        <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Album Organization Details:</span>
        <div className="flex flex-col gap-2 max-h-[250px] overflow-y-auto pr-1">
          {summary.length === 0 ? (
            <div className="text-center py-6 text-xs text-zinc-500 border border-zinc-900 rounded-lg bg-zinc-950/40">
              Screenshots scanned, but none of them matched banking, shopping, certificates, job application, or study folders. No albums updated.
            </div>
          ) : (
            summary.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl border border-zinc-900 bg-zinc-900/40"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <FolderOpen className="size-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold text-zinc-200 truncate">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {item.isNew ? "New Album Created" : "Existing Album Updated"}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300">
                    +{item.addedCount} {item.addedCount === 1 ? "photo" : "photos"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <Button
          onClick={onClose}
          className="flex-1 h-10 border border-zinc-800 bg-transparent hover:bg-zinc-900 text-zinc-300 font-semibold rounded-lg cursor-pointer"
        >
          Dismiss
        </Button>
        <Link href="/albums" className="flex-1" onClick={onClose}>
          <Button className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/10">
            <span>View Albums</span>
            <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
