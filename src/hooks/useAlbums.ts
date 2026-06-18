import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ImmichAlbum } from "@/types/album";

export function useAlbums() {
  const queryClient = useQueryClient();

  const albumsQuery = useQuery<ImmichAlbum[]>({
    queryKey: ["albums"],
    queryFn: async () => {
      const res = await fetch("/api/assets?albums=true");
      if (!res.ok) {
        throw new Error("Failed to fetch albums from library.");
      }
      return res.json();
    },
  });

  const createAlbumMutation = useMutation({
    mutationFn: async (command: string) => {
      const res = await fetch("/api/create-album", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || "Failed to generate AI album");
      }

      return res.json() as Promise<{ albumId: string; albumName: string; addedCount: number }>;
    },
    onSuccess: () => {
      // Invalidate queries so dashboard and albums list update
      queryClient.invalidateQueries({ queryKey: ["albums"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  return {
    albums: albumsQuery.data || [],
    isLoading: albumsQuery.isLoading,
    error: albumsQuery.error,
    refetchAlbums: albumsQuery.refetch,
    
    createAlbum: createAlbumMutation.mutate,
    createAlbumAsync: createAlbumMutation.mutateAsync,
    isCreating: createAlbumMutation.isPending,
    createError: createAlbumMutation.error,
    createSuccess: createAlbumMutation.isSuccess,
    createdAlbumData: createAlbumMutation.data,
  };
}
