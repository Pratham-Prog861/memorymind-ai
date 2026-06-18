import { z } from "zod";

export const searchInputSchema = z.object({
  query: z.string().min(1, "Search query is required"),
});

export const createAlbumSchema = z.object({
  command: z.string().min(1, "Command is required"),
});

export const settingsSchema = z.object({
  immichApiUrl: z.string().url("Invalid Immich API URL (must start with http:// or https://)"),
  immichApiKey: z.string().min(1, "Immich API Key is required"),
  geminiApiKey: z.string().min(1, "Gemini API Key is required"),
});

export type SearchInput = z.infer<typeof searchInputSchema>;
export type CreateAlbumInput = z.infer<typeof createAlbumSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
