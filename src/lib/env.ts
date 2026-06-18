import { z } from "zod";

const envSchema = z.object({
  IMMICH_API_URL: z.string().url().default("http://localhost:2283"),
  IMMICH_API_KEY: z.string().min(1, "Immich API Key is required"),
  GEMINI_API_KEY: z.string().min(1, "Gemini API Key is required"),
});

export type Env = z.infer<typeof envSchema>;

export function getEnv() {
  const payload = {
    IMMICH_API_URL: process.env.IMMICH_API_URL || "http://localhost:2283",
    IMMICH_API_KEY: process.env.IMMICH_API_KEY || "",
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",
  };

  const parsed = envSchema.safeParse(payload);
  return parsed;
}

export function getEnvOrThrow() {
  const result = getEnv();
  if (!result.success) {
    throw new Error(
      `Configuration error: ${result.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ")}`
    );
  }
  return result.data;
}
