import { AssetType } from "./asset";

export interface SearchFilters {
  type?: AssetType | null;
  isFavorite?: boolean | null;
  city?: string | null;
  country?: string | null;
  takenAfter?: string | null;
  takenBefore?: string | null;
}

export interface SearchIntent {
  type: "smart" | "metadata";
  smartQuery: string;
  filters: SearchFilters;
}
