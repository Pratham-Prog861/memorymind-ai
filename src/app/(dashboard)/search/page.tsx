"use client";

import { useState } from "react";
import SearchInput from "@/components/search/SearchInput";
import SearchResults from "@/components/search/SearchResults";
import { useSearch } from "@/hooks/useSearch";
import { AssetGridSkeleton } from "@/components/shared/Loading";
import { Sparkles, AlertCircle } from "lucide-react";

export default function SearchPage() {
  const [activeQuery, setActiveQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const { data: assets, isLoading, error } = useSearch(activeQuery);

  const handleSearch = (query: string) => {
    setActiveQuery(query);
    setHasSearched(true);
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in slide-in-from-bottom-3 duration-350">
      {/* Intro Banner */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="size-5 text-indigo-400" />
          <span>AI Search Intent</span>
        </h2>
        <p className="text-sm text-zinc-500 max-w-xl">
          Search your photos with plain English commands. Gemini converts your language into semantic search terms and metadata filters to fetch exact matches.
        </p>
      </div>

      {/* Input Form */}
      <SearchInput onSearch={handleSearch} isLoading={isLoading} />

      {/* Search Output Section */}
      <div className="mt-4">
        {isLoading ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
              <span className="text-xs text-zinc-500 font-semibold tracking-wider uppercase">
                AI is searching your library...
              </span>
            </div>
            <AssetGridSkeleton />
          </div>
        ) : error ? (
          <div className="flex items-center gap-3 border border-rose-500/20 bg-rose-500/5 text-rose-400 p-4 rounded-xl">
            <AlertCircle className="size-5 shrink-0" />
            <div className="flex flex-col gap-0.5 text-sm">
              <span className="font-semibold">Search failed</span>
              <span>{error instanceof Error ? error.message : "Ensure your Immich connection and Gemini credentials are set up."}</span>
            </div>
          </div>
        ) : (
          <SearchResults assets={assets || []} hasSearched={hasSearched} />
        )}
      </div>
    </div>
  );
}
