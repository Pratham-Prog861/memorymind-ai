import { ImmichAsset } from "./asset";

export interface ImmichAlbum {
  id: string;
  albumName: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  albumThumbnailAssetId?: string | null;
  shared?: boolean;
  assetCount: number;
  assets?: ImmichAsset[];
}

export interface CreateAlbumResponse {
  id: string;
  albumName: string;
  createdAt: string;
}
