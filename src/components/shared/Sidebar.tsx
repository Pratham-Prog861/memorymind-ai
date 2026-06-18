"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import * as Icons from "lucide-react";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Dynamic Icon Component
function NavIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

interface SidebarProps {
  collapsed?: boolean;
  setCollapsed?: (val: boolean) => void;
  className?: string;
}

export default function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col border-r border-zinc-800 bg-zinc-950 text-zinc-400 transition-all duration-300 relative",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      {/* Sidebar Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-800 bg-black/40">
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2 font-bold text-white text-lg tracking-tight select-none">
            <span className="size-8 rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Icons.Sparkles className="size-4 text-white animate-pulse" />
            </span>
            <span>MemoryMind <span className="bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">AI</span></span>
          </Link>
        )}
        {collapsed && (
          <Link href="/" className="mx-auto flex size-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-md select-none">
            <Icons.Sparkles className="size-4 text-white" />
          </Link>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 p-3">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all group duration-150 relative",
                isActive
                  ? "bg-zinc-900 text-white shadow-inner border-l-2 border-indigo-500"
                  : "hover:bg-zinc-900/60 hover:text-zinc-200"
              )}
              title={collapsed ? item.name : undefined}
            >
              <NavIcon
                name={item.icon}
                className={cn(
                  "size-5 transition-transform group-hover:scale-105",
                  isActive ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
                )}
              />
              {!collapsed && <span>{item.name}</span>}
              
              {/* Tooltip for collapsed mode */}
              {collapsed && (
                <div className="absolute left-16 scale-0 rounded bg-zinc-900 px-2 py-1 text-xs text-white border border-zinc-800 transition-all duration-150 origin-left group-hover:scale-100 z-50 whitespace-nowrap shadow-xl">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle Button */}
      <div className="p-3 border-t border-zinc-800 bg-black/20">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center justify-center rounded-lg p-2 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition-colors border border-zinc-800/40 bg-zinc-950"
        >
          {collapsed ? (
            <Icons.ChevronRight className="size-5" />
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <Icons.ChevronLeft className="size-5" />
              <span>Collapse Menu</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
