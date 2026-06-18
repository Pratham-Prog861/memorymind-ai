"use client";

import { ImmichAlbum } from "@/types/album";
import AlbumCard from "./AlbumCard";
import { FolderHeart } from "lucide-react";

interface AlbumGridProps {
  albums: ImmichAlbum[];
}

export default function AlbumGrid({ albums }: AlbumGridProps) {
  if (albums.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 w-full">
        <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 mb-4">
          <FolderHeart className="size-10" />
        </div>
        <h3 className="text-md font-bold text-zinc-300">No albums found</h3>
        <p className="text-sm text-zinc-500 mt-1 max-w-sm">
          You haven't created any albums yet. Use the AI album creation tool above or create one from your Immich server.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-x-6 md:gap-y-8">
      {albums.map((album) => (
        <AlbumCard key={album.id} album={album} />
      ))}
    </div>
  );
}
