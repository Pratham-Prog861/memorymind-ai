"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";

interface SearchInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export default function SearchInput({ onSearch, isLoading }: SearchInputProps) {
  const [query, setQuery] = useState("");

  const suggestions = [
    "Show me beach photos",
    "Find birthday pictures",
    "Show photos from Goa",
    "Find dog photos",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleSuggestionClick = (suggested: string) => {
    setQuery(suggested);
    onSearch(suggested);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg blur opacity-25 group-focus-within:opacity-75 transition-opacity duration-300 pointer-events-none" />
          <div className="relative flex items-center">
            <Search className="absolute left-3 size-5 text-zinc-500 pointer-events-none" />
            <Input
              type="text"
              placeholder="Ask Gemini to find photos (e.g. 'sunset photos from my trip to Goa')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-4 h-12 bg-zinc-950/60 border-zinc-800 text-white rounded-lg focus-visible:ring-indigo-500 focus-visible:border-indigo-500 w-full placeholder:text-zinc-500"
              disabled={isLoading}
            />
          </div>
        </div>
        <Button
          type="submit"
          className="h-12 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shrink-0 shadow-lg shadow-indigo-600/20 active:scale-98 rounded-lg flex items-center gap-2 cursor-pointer"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="size-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          <span>Search with AI</span>
        </Button>
      </form>

      {/* Suggested prompts list */}
      <div className="flex flex-col gap-2 mt-1">
        <span className="text-xs text-zinc-500 font-medium">Try searching for:</span>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(s)}
              disabled={isLoading}
              className="text-xs font-medium bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
