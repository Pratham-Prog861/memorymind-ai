"use client";

import { useState } from "react";
import Image from "next/image";
import { ImmichAlbum } from "@/types/album";
import { useQuery } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FolderHeart, Image as ImageIcon, Calendar, Layers } from "lucide-react";
import AssetCard from "../search/AssetCard";
import { AssetGridSkeleton } from "../shared/Loading";
import { format } from "date-fns";

interface AlbumCardProps {
  album: ImmichAlbum;
}

export default function AlbumCard({ album }: AlbumCardProps) {
  const [open, setOpen] = useState(false);

  // Fetch the full album details (including asset lists) when modal opens
  const { data: fullAlbum, isLoading } = useQuery<ImmichAlbum>({
    queryKey: ["album", album.id],
    queryFn: async () => {
      const res = await fetch(`/api/assets?albums=true&albumId=${album.id}`);
      if (!res.ok) throw new Error("Failed to fetch album photos");
      return res.json();
    },
    enabled: open,
  });

  const coverUrl = album.albumThumbnailAssetId
    ? `/api/assets?id=${album.albumThumbnailAssetId}&size=thumbnail`
    : "/placeholder.jpg";

  const date = new Date(album.createdAt);
  const formattedDate = !isNaN(date.getTime()) ? format(date, "MMM dd, yyyy") : "Unknown Date";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <button type="button" className="group flex flex-col w-full text-left bg-transparent border-none p-0 cursor-pointer focus:outline-none select-none">
          {/* Cover image container */}
          <div className="aspect-[4/3] w-full rounded-[8px] overflow-hidden border border-zinc-850/60 bg-zinc-900 relative shadow-md transition-shadow duration-300 group-hover:shadow-black/50">
            <Image
              src={coverUrl}
              alt={album.albumName}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              unoptimized
            />
            {/* Top right icon */}
            <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/45 text-indigo-400 border border-white/10 backdrop-blur-md shadow">
              <FolderHeart className="size-4" />
            </div>
            
            {/* Overlay badge with items count */}
            <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/55 text-[10px] font-semibold text-zinc-200 border border-white/5 backdrop-blur-md flex items-center gap-1">
              <ImageIcon className="size-3 text-zinc-400" />
              <span>{album.assetCount} {album.assetCount === 1 ? "Item" : "Items"}</span>
            </div>
          </div>

          {/* Metadata sitting below the cover container */}
          <div className="flex flex-col mt-2.5 px-0.5 min-w-0">
            <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-white truncate transition-colors duration-150 tracking-tight leading-snug">
              {album.albumName}
            </h3>
            {album.description ? (
              <p className="text-xs text-zinc-500 truncate leading-relaxed mt-0.5">
                {album.description}
              </p>
            ) : (
              <p className="text-[10px] text-zinc-500 mt-0.5 font-medium">
                Created {formattedDate}
              </p>
            )}
            {album.description && (
              <div className="flex items-center gap-1 text-[9px] text-zinc-600 mt-0.5">
                <Calendar className="size-2.5" />
                <span>Created {formattedDate}</span>
              </div>
            )}
          </div>
        </button>
      } />

      {/* Album Contents Modal */}
      <DialogContent className="max-w-6xl w-[95vw] h-[85vh] max-h-[85vh] border-zinc-800 bg-zinc-950 p-6 overflow-hidden flex flex-col">
        <DialogHeader className="pb-4 border-b border-zinc-900 shrink-0">
          <DialogTitle className="text-lg font-bold text-white flex items-center gap-2">
            <FolderHeart className="size-5 text-indigo-400" />
            <span>{album.albumName}</span>
          </DialogTitle>
          {album.description && (
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl leading-relaxed">
              {album.description}
            </p>
          )}
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4 min-h-[30vh]">
          {isLoading ? (
            <div className="flex flex-col gap-4">
              <span className="text-xs text-zinc-500 animate-pulse">Loading album photos...</span>
              <AssetGridSkeleton />
            </div>
          ) : !fullAlbum?.assets || fullAlbum.assets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <ImageIcon className="size-10 text-zinc-700 mb-2 animate-bounce" />
              <h4 className="text-sm font-semibold text-zinc-400">Album is empty</h4>
              <p className="text-xs text-zinc-600 mt-1">Add matching photos using the AI search.</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 md:gap-2 after:content-[''] after:grow-[99999] after:h-0">
              {fullAlbum.assets.map((asset) => (
                <AssetCard key={asset.id} asset={asset} />
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
