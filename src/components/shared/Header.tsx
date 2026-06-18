"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import { NAVIGATION_ITEMS } from "@/lib/constants";

export default function Header() {
  const pathname = usePathname();
  const currentNav = NAVIGATION_ITEMS.find((item) => item.href === pathname);
  const title = currentNav ? currentNav.name : "MemoryMind AI";

  return (
    <header className="hidden md:flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/60 backdrop-blur-md px-6 z-30 sticky top-0">
      {/* Title */}
      <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2 select-none">
        {currentNav && (
          <span className="p-1 rounded-md bg-zinc-900 border border-zinc-800/80 text-zinc-400">
            {currentNav.name === "Dashboard" && <Icons.LayoutDashboard className="size-4" />}
            {currentNav.name === "AI Search" && <Icons.Search className="size-4" />}
            {currentNav.name === "AI Albums" && <Icons.FolderHeart className="size-4" />}
            {currentNav.name === "Screenshot Organizer" && <Icons.Layers className="size-4" />}
            {currentNav.name === "Settings" && <Icons.Settings className="size-4" />}
          </span>
        )}
        <span>{title}</span>
      </h1>

      {/* Connection Indicator & Settings Shortcuts */}
      <div className="flex items-center gap-4">
        <Link
          href="/settings"
          className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 transition-colors py-1 px-3 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Immich connected</span>
        </Link>
      </div>
    </header>
  );
}
