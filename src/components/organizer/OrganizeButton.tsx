"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Layers, Play, Sparkles } from "lucide-react";

interface OrganizeButtonProps {
  onStart: () => void;
  status: "idle" | "running" | "success" | "error";
  progress: number;
  message: string;
}

export default function OrganizeButton({
  onStart,
  status,
  progress,
  message,
}: OrganizeButtonProps) {
  const isRunning = status === "running";

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
      {isRunning ? (
        <div className="flex flex-col gap-3 w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-5 shadow-2xl animate-in fade-in duration-300">
          <div className="flex items-center justify-between text-xs text-zinc-400 font-semibold uppercase tracking-wider">
            <span>Progress: {progress}%</span>
            <span className="flex items-center gap-1.5 text-indigo-400">
              <Loader2 className="size-3 animate-spin" />
              <span>Analyzing</span>
            </span>
          </div>
          
          {/* Progress bar background */}
          <div className="h-2.5 w-full bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/80">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-xs text-zinc-400 text-center font-medium leading-relaxed mt-1 animate-pulse">
            {message}
          </p>
        </div>
      ) : (
        <Button
          onClick={onStart}
          size="lg"
          className="w-full h-14 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-bold transition-all shadow-xl shadow-indigo-600/10 active:scale-98 rounded-xl flex items-center justify-center gap-3 cursor-pointer text-base"
        >
          <Layers className="size-5" />
          <span>Scan & Organize Screenshots</span>
        </Button>
      )}
    </div>
  );
}
