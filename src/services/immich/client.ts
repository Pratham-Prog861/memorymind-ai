import { getEnv } from "@/lib/env";

export class ImmichApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ImmichApiError";
    this.status = status;
  }
}

export async function immichFetch(path: string, options: RequestInit = {}) {
  const envResult = getEnv();
  
  if (!envResult.success) {
    // Check if IMMICH_API_KEY is missing
    const errors = envResult.error.flatten().fieldErrors;
    if (errors.IMMICH_API_KEY) {
      throw new Error("Immich API Key is missing. Please set IMMICH_API_KEY in your environment.");
    }
  }

  // Fallback defaults if getEnv failed but we somehow passed validation or keys are missing
  const IMMICH_API_URL = process.env.IMMICH_API_URL || "http://localhost:2283";
  const IMMICH_API_KEY = process.env.IMMICH_API_KEY || "";

  const cleanBaseUrl = IMMICH_API_URL.endsWith("/")
    ? IMMICH_API_URL.slice(0, -1)
    : IMMICH_API_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  
  // All Immich routes prefix is /api
  const url = `${cleanBaseUrl}/api${cleanPath}`;

  const headers = new Headers(options.headers);
  if (IMMICH_API_KEY) {
    headers.set("x-api-key", IMMICH_API_KEY);
  }
  headers.set("Accept", "application/json");
  
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorDetail = "";
    try {
      errorDetail = await response.text();
    } catch {
      errorDetail = response.statusText;
    }
    throw new ImmichApiError(response.status, `Immich API error (${response.status}): ${errorDetail}`);
  }

  return response;
}
