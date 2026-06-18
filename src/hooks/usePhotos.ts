import { useInfiniteQuery } from "@tanstack/react-query";
import { ImmichAsset } from "@/types/asset";

const PAGE_SIZE = 48;

export function usePhotos() {
  const query = useInfiniteQuery<ImmichAsset[]>({
    queryKey: ["photos"],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await fetch(`/api/assets?page=${pageParam}&size=${PAGE_SIZE}`);
      if (!res.ok) {
        throw new Error("Failed to fetch photos from library.");
      }
      return res.json();
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      // If the last page is empty or has fewer items than our page size, there are no more pages
      return lastPage.length === PAGE_SIZE ? allPages.length + 1 : undefined;
    },
    staleTime: 1000 * 60 * 2, // cache photos list for 2 minutes
  });

  const photos = query.data ? query.data.pages.flat() : [];

  return {
    photos,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  };
}
