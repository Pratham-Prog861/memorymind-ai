"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import * as Icons from "lucide-react";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

function NavIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="md:hidden border-b border-zinc-800 bg-zinc-950 px-4 h-16 flex items-center justify-between z-40 sticky top-0">
      {/* Mobile Logo */}
      <Link href="/" className="flex items-center gap-2 font-bold text-white text-md">
        <span className="size-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center shadow-md select-none">
          <Icons.Sparkles className="size-4 text-white" />
        </span>
        <span>MemoryMind <span className="text-indigo-400">AI</span></span>
      </Link>

      {/* Hamburger Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-zinc-800/80 bg-zinc-900/40"
        aria-label="Toggle Menu"
      >
        {isOpen ? <Icons.X className="size-5" /> : <Icons.Menu className="size-5" />}
      </button>

      {/* Slide-over Mobile Navigation Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden top-16 animate-in fade-in slide-in-from-top duration-200">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

          {/* Drawer Menu */}
          <div className="relative flex w-full flex-col bg-zinc-950 border-b border-zinc-800 p-4 shadow-2xl">
            <nav className="space-y-1">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-zinc-900 text-white border-l-2 border-indigo-500"
                        : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                    )}
                  >
                    <NavIcon
                      name={item.icon}
                      className={cn(
                        "size-5",
                        isActive ? "text-indigo-400" : "text-zinc-500"
                      )}
                    />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
