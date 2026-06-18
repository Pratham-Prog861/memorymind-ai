"use client";

import StatsCards from "@/components/dashboard/StatsCards";
import RecentAlbums from "@/components/dashboard/RecentAlbums";
import QuickActions from "@/components/dashboard/QuickActions";
import ImageUploader from "@/components/dashboard/ImageUploader";
import { Sparkles, Image as ImageIcon } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Welcome Hero banner */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-r from-zinc-950 via-zinc-900 to-indigo-950/20 p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <ImageIcon className="size-64 text-white" />
        </div>
        <div className="relative z-10 flex flex-col gap-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20 self-start">
            <Sparkles className="size-3.5 animate-pulse" />
            <span>Welcome to MemoryMind AI</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-2">
            Organize Your Photos with the Power of AI
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed mt-1">
            Search naturally, generate thematic albums, and let Gemini classify your screenshot clutter into neat folders automatically.
          </p>
        </div>
      </div>

      {/* Stats Cards Widgets */}
      <StatsCards />

      {/* Main Grid: Recent Albums, Uploader & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <RecentAlbums />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-6">
          <ImageUploader />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
