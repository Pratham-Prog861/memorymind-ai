"use client";

import CreateAlbumDialog from "@/components/albums/CreateAlbumDialog";
import AlbumGrid from "@/components/albums/AlbumGrid";
import { useAlbums } from "@/hooks/useAlbums";
import { AssetGridSkeleton } from "@/components/shared/Loading";
import { FolderHeart, AlertCircle } from "lucide-react";

export default function AlbumsPage() {
  const { albums, isLoading, error } = useAlbums();

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FolderHeart className="size-5 text-indigo-400" />
            <span>AI Albums</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            View your custom albums or use the AI generator to scan your photo library and group matching photos into a new theme-based album.
          </p>
        </div>
        <CreateAlbumDialog />
      </div>

      {/* Album grid wrapper */}
      <div className="mt-4">
        {isLoading ? (
          <div className="flex flex-col gap-4">
            <span className="text-xs text-zinc-500 animate-pulse">Loading albums list...</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-x-6 md:gap-y-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col w-full bg-transparent p-0">
                  <div className="aspect-[4/3] w-full rounded-[8px] bg-zinc-900 animate-pulse" />
                  <div className="h-4 w-3/4 bg-zinc-850 animate-pulse rounded mt-3" />
                  <div className="h-3 w-1/2 bg-zinc-850 animate-pulse rounded mt-1.5" />
                </div>
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="flex items-center gap-3 border border-rose-500/20 bg-rose-500/5 text-rose-400 p-4 rounded-xl">
            <AlertCircle className="size-5 shrink-0" />
            <div className="flex flex-col gap-0.5 text-sm">
              <span className="font-semibold">Failed to load albums</span>
              <span>{error instanceof Error ? error.message : "Confirm your connection to Immich is healthy."}</span>
            </div>
          </div>
        ) : (
          <AlbumGrid albums={albums} />
        )}
      </div>
    </div>
  );
}
