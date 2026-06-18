"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import * as Icons from "lucide-react";
import { LibraryStats } from "@/services/immich/assets";

export default function StatsCards() {
  const { data: stats, isLoading, error } = useQuery<LibraryStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await fetch("/api/assets?stats=true");
      if (!res.ok) throw new Error("Failed to fetch library stats.");
      return res.json();
    },
  });

  const cards = [
    {
      title: "Total Assets",
      value: stats?.totalAssets,
      description: "Photos and videos in your Immich library",
      icon: "Image",
      color: "text-indigo-400",
      bg: "bg-indigo-500/10",
      border: "border-indigo-500/20",
    },
    {
      title: "Total Albums",
      value: stats?.totalAlbums,
      description: "Albums created to categorize your media",
      icon: "Folder",
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      title: "Screenshots Count",
      value: stats?.screenshotsCount,
      description: "Detected screenshots in your library",
      icon: "Layers",
      color: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, idx) => {
        const IconComponent = (Icons as any)[card.icon] || Icons.HelpCircle;
        
        return (
          <Card key={idx} className={`border ${card.border} bg-zinc-950/40 backdrop-blur-md`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-zinc-400">{card.title}</CardTitle>
              <div className={`p-2 rounded-lg ${card.bg}`}>
                <IconComponent className={`size-5 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="h-8 w-24 bg-zinc-800 animate-pulse rounded mt-1" />
              ) : error ? (
                <div className="text-xs text-rose-500 mt-1">Error loading stats</div>
              ) : (
                <div className="text-3xl font-extrabold text-white tracking-tight">
                  {card.value?.toLocaleString() ?? 0}
                </div>
              )}
              <p className="text-xs text-zinc-500 mt-2">{card.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
