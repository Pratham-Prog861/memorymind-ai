import { useQuery } from "@tanstack/react-query";
import { ImmichAsset } from "@/types/asset";

export function useSearch(query: string) {
  return useQuery<ImmichAsset[]>({
    queryKey: ["search", query],
    queryFn: async () => {
      if (!query.trim()) return [];
      
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Search request failed");
      }

      return res.json();
    },
    enabled: query.trim().length > 0,
    staleTime: 1000 * 60 * 5, // cache search results for 5 minutes
    retry: false,
  });
}
