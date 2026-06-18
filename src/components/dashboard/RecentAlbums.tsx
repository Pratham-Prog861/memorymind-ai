"use client";

import Link from "next/link";
import { useAlbums } from "@/hooks/useAlbums";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FolderHeart, Image as ImageIcon, Plus } from "lucide-react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

export default function RecentAlbums() {
  const { albums, isLoading, error } = useAlbums();

  // Show up to 4 recent albums
  const recentAlbums = albums
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <Card className="border-zinc-800 bg-zinc-950/40 backdrop-blur-md">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-md font-bold text-white flex items-center gap-2">
            <FolderHeart className="size-5 text-indigo-400" />
            <span>Recently Created Albums</span>
          </CardTitle>
          <CardDescription className="text-zinc-500">
            Your latest auto-organized and custom photo collections
          </CardDescription>
        </div>
        <Link
          href="/albums"
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 rounded-lg py-1.5 px-3"
        >
          <Plus className="size-3.5" />
          <span>View All</span>
        </Link>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-6 text-xs text-rose-500">
            Failed to load albums
          </div>
        ) : recentAlbums.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 border border-dashed border-zinc-800 rounded-lg bg-zinc-950/20">
            <ImageIcon className="size-8 text-zinc-600 mb-2" />
            <p className="text-sm text-zinc-400">No albums found</p>
            <p className="text-xs text-zinc-600 mt-1">Create one using the AI tool or settings</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {recentAlbums.map((album) => {
              const coverUrl = album.albumThumbnailAssetId
                ? `/api/assets?id=${album.albumThumbnailAssetId}&size=thumbnail`
                : "/placeholder.jpg";

              return (
                <Link
                  key={album.id}
                  href="/albums"
                  className="group flex flex-col gap-2 hover:no-underline"
                >
                  <div className="aspect-square w-full rounded-lg overflow-hidden border border-zinc-800 bg-zinc-900 relative">
                    <Image
                      src={coverUrl}
                      alt={album.albumName}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      unoptimized // Avoid Next.js image optimization errors for proxied content
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2">
                      <span className="text-[10px] text-zinc-300 font-medium">Open Album</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="text-sm font-semibold text-zinc-200 truncate group-hover:text-white transition-colors">
                      {album.albumName}
                    </h3>
                    <p className="text-xs text-zinc-500">
                      {album.assetCount} {album.assetCount === 1 ? "item" : "items"}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
