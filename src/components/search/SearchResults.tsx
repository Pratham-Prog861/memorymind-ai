"use client";

import { ImmichAsset } from "@/types/asset";
import AssetCard from "./AssetCard";
import { Image as ImageIcon } from "lucide-react";

interface SearchResultsProps {
  assets: ImmichAsset[];
  hasSearched: boolean;
}

export default function SearchResults({ assets, hasSearched }: SearchResultsProps) {
  if (!hasSearched) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20">
        <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 mb-4 animate-pulse">
          <ImageIcon className="size-10" />
        </div>
        <h3 className="text-md font-bold text-zinc-300">Ready to search</h3>
        <p className="text-sm text-zinc-500 mt-1 max-w-sm">
          Enter a query above or click a suggestion to search your Immich library with AI.
        </p>
      </div>
    );
  }

  if (assets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20">
        <div className="p-4 rounded-full bg-zinc-900 border border-zinc-800 text-rose-500/80 mb-4">
          <ImageIcon className="size-10" />
        </div>
        <h3 className="text-md font-bold text-zinc-300">No matching assets found</h3>
        <p className="text-sm text-zinc-500 mt-1 max-w-sm">
          Gemini translated your request, but Immich couldn't find any photos matching that description. Try adjusting your query.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
        <span className="text-xs text-zinc-500 font-semibold tracking-wider uppercase">
          Search Results ({assets.length})
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {assets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
}
