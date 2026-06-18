"use client";

import { usePhotos } from "@/hooks/usePhotos";
import AssetCard from "@/components/search/AssetCard";
import { format, isToday, isYesterday } from "date-fns";
import { Image as ImageIcon, Loader2, RefreshCw, AlertCircle } from "lucide-react";
import { ImmichAsset } from "@/types/asset";

// Helper to group photos by date
function groupPhotosByDate(photos: ImmichAsset[]) {
  const groups: { [key: string]: ImmichAsset[] } = {};

  photos.forEach((photo) => {
    const date = new Date(photo.localDateTime);
    if (isNaN(date.getTime())) {
      const key = "Unknown Date";
      if (!groups[key]) groups[key] = [];
      groups[key].push(photo);
      return;
    }

    let dateStr = "";
    if (isToday(date)) {
      dateStr = "Today";
    } else if (isYesterday(date)) {
      dateStr = "Yesterday";
    } else {
      dateStr = format(date, "MMMM d, yyyy");
    }

    if (!groups[dateStr]) {
      groups[dateStr] = [];
    }
    groups[dateStr].push(photo);
  });

  return Object.entries(groups).map(([date, items]) => ({
    date,
    items,
  }));
}

export default function PhotosPage() {
  const {
    photos,
    isLoading,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = usePhotos();

  const groupedPhotos = groupPhotosByDate(photos);

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ImageIcon className="size-5 text-indigo-400" />
            <span>All Photos</span>
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl">
            Browse your entire Immich photo library. Click on any thumbnail to view full details and download options.
          </p>
        </div>
        <button
          onClick={() => refetch()}
          disabled={isLoading || isFetchingNextPage}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Content */}
      <div className="mt-2">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="size-8 text-indigo-500 animate-spin" />
            <span className="text-sm text-zinc-400">Loading your photo library...</span>
          </div>
        ) : isError ? (
          <div className="flex items-center gap-3 border border-rose-500/20 bg-rose-500/5 text-rose-400 p-4 rounded-xl">
            <AlertCircle className="size-5 shrink-0" />
            <div className="flex flex-col gap-0.5 text-sm">
              <span className="font-semibold">Failed to load photos</span>
              <span>{error instanceof Error ? error.message : "Ensure Immich is running and your API key is correct."}</span>
            </div>
          </div>
        ) : photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20">
            <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 mb-4">
              <ImageIcon className="size-10" />
            </div>
            <h3 className="text-md font-bold text-zinc-300">Your library is empty</h3>
            <p className="text-sm text-zinc-500 mt-1 max-w-sm">
              Go to the Dashboard to upload new photos, or make sure your Immich connection is working.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {groupedPhotos.map(({ date, items }) => (
              <div key={date} className="flex flex-col gap-2">
                <div className="flex items-center justify-between sticky top-0 bg-zinc-950/75 backdrop-blur-md py-3 z-20 border-b border-zinc-900/40 px-1 mb-2">
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-sm sm:text-md font-bold text-zinc-100 tracking-tight">{date}</h3>
                    <span className="text-xs text-zinc-500 font-medium">({items.length} {items.length === 1 ? "photo" : "photos"})</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 md:gap-2 after:content-[''] after:grow-[99999] after:h-0">
                  {items.map((asset) => (
                    <AssetCard key={asset.id} asset={asset} />
                  ))}
                </div>
              </div>
            ))}

            {/* Load More Section */}
            <div className="flex flex-col items-center justify-center pt-6 pb-12 border-t border-zinc-900 mt-4">
              {hasNextPage ? (
                <button
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 px-6 py-2.5 text-sm font-semibold text-white transition-colors shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isFetchingNextPage ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Loading more...</span>
                    </>
                  ) : (
                    <span>Load More Photos</span>
                  )}
                </button>
              ) : (
                <span className="text-xs text-zinc-500 font-medium">
                  Showing all {photos.length} photos • You've reached the end of your library
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
