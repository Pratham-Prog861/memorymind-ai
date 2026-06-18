export type AssetType = "IMAGE" | "VIDEO" | "AUDIO" | "OTHER";

export interface ExifInfo {
  make?: string | null;
  model?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  dateTimeOriginal?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  description?: string | null;
}

export interface ImmichAsset {
  id: string;
  deviceAssetId: string;
  ownerId: string;
  deviceId: string;
  type: AssetType;
  originalFileName: string;
  originalPath: string;
  createdAt: string;
  updatedAt: string;
  fileModifiedAt: string;
  fileCreatedAt: string;
  localDateTime: string;
  duration?: string | null;
  isFavorite: boolean;
  isArchived: boolean;
  isTrashed: boolean;
  durationInSeconds?: number | null;
  exifInfo?: ExifInfo | null;
  thumbhash?: string | null;
  checksum: string;
  width?: number;
  height?: number;
}

export interface OcrResult {
  text: string;
}
