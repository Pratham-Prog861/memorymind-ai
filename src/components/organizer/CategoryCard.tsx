"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    color: string;
  };
}

export default function CategoryCard({ category }: CategoryCardProps) {
  // Define color variations for glowing borders and backgrounds
  const colorMap: Record<string, { ring: string; text: string; bg: string; dot: string }> = {
    emerald: {
      ring: "group-hover:border-emerald-500/30",
      text: "text-emerald-400",
      bg: "bg-emerald-500/10",
      dot: "bg-emerald-500",
    },
    indigo: {
      ring: "group-hover:border-indigo-500/30",
      text: "text-indigo-400",
      bg: "bg-indigo-500/10",
      dot: "bg-indigo-500",
    },
    amber: {
      ring: "group-hover:border-amber-500/30",
      text: "text-amber-400",
      bg: "bg-amber-500/10",
      dot: "bg-amber-500",
    },
    blue: {
      ring: "group-hover:border-blue-500/30",
      text: "text-blue-400",
      bg: "bg-blue-500/10",
      dot: "bg-blue-500",
    },
    purple: {
      ring: "group-hover:border-purple-500/30",
      text: "text-purple-400",
      bg: "bg-purple-500/10",
      dot: "bg-purple-500",
    },
    rose: {
      ring: "group-hover:border-rose-500/30",
      text: "text-rose-400",
      bg: "bg-rose-500/10",
      dot: "bg-rose-500",
    },
  };

  const scheme = colorMap[category.color] || colorMap.indigo;

  return (
    <Card className={cn(
      "group border-zinc-800 bg-zinc-950/45 hover:bg-zinc-900/25 transition-all duration-300 relative overflow-hidden",
      scheme.ring
    )}>
      <CardContent className="p-4 flex gap-4 items-start">
        {/* Color-themed icon box */}
        <div className={cn("p-2.5 rounded-lg shrink-0 transition-transform duration-200 group-hover:scale-105", scheme.bg)}>
          <FolderOpen className={cn("size-5", scheme.text)} />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className={cn("size-2 rounded-full", scheme.dot)} />
            <h3 className="text-sm font-bold text-zinc-200 group-hover:text-white transition-colors">
              {category.name}
            </h3>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed mt-0.5">
            {category.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
