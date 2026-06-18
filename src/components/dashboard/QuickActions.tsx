"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Layers, Search, Settings, ArrowRight } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "AI Semantic Search",
      description: "Find photos using natural language like 'dog on beach'",
      href: "/search",
      icon: Search,
      color: "text-blue-400",
      border: "hover:border-blue-500/40",
      bg: "bg-blue-500/10",
    },
    {
      title: "Screenshot Organizer",
      description: "Auto-scan & categorize banking, tickets, receipts, and study files",
      href: "/organizer",
      icon: Layers,
      color: "text-rose-400",
      border: "hover:border-rose-500/40",
      bg: "bg-rose-500/10",
    },
    {
      title: "Create AI Album",
      description: "Create smart photo albums automatically with one request",
      href: "/albums",
      icon: Sparkles,
      color: "text-purple-400",
      border: "hover:border-purple-500/40",
      bg: "bg-purple-500/10",
    },
    {
      title: "Manage Settings",
      description: "Update API credentials and verify connection status",
      href: "/settings",
      icon: Settings,
      color: "text-zinc-400",
      border: "hover:border-zinc-500/40",
      bg: "bg-zinc-500/10",
    },
  ];

  return (
    <Card className="border-zinc-800 bg-zinc-950/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-md font-bold text-white flex items-center gap-2">
          <Sparkles className="size-5 text-indigo-400 animate-pulse" />
          <span>Quick Actions</span>
        </CardTitle>
        <CardDescription className="text-zinc-500">
          Jump straight into AI operations and library management tools
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions.map((act, idx) => {
            const Icon = act.icon;
            return (
              <Link
                key={idx}
                href={act.href}
                className={`group flex items-start gap-4 rounded-xl border border-zinc-850 p-4 transition-all bg-zinc-900/30 ${act.border} hover:bg-zinc-900/70`}
              >
                <div className={`p-3 rounded-lg ${act.bg} shrink-0 transition-transform group-hover:scale-105`}>
                  <Icon className={`size-5 ${act.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold text-sm text-zinc-200 group-hover:text-white transition-colors">
                      {act.title}
                    </h3>
                    <ArrowRight className="size-3 text-zinc-500 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-4px] group-hover:translate-x-0" />
                  </div>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
