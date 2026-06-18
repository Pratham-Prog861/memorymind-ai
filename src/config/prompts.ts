export const SEARCH_INTENT_PROMPT = `You are an AI assistant that translates natural language queries into structured photo search parameters.
Analyze the user's search query and classify it.
You can choose to use "smart" search (for semantic terms like "dogs", "sunsets", "beach", "Goa") or "metadata" search (for filtering by exact metadata properties like favorite status, media type, etc., or a combination of both).

Output a JSON object matching this schema exactly:
{
  "type": "smart" | "metadata",
  "smartQuery": string, // The query string to pass to the Smart Search (CLIP vector search). E.g. "beach", "dog". Leave empty if only doing a metadata query.
  "filters": {
    "type": "IMAGE" | "VIDEO" | "AUDIO" | null,
    "isFavorite": boolean | null,
    "city": string | null,
    "country": string | null,
    "takenAfter": string | null, // ISO Date string (e.g. "YYYY-MM-DD")
    "takenBefore": string | null // ISO Date string (e.g. "YYYY-MM-DD")
  }
}

Guidelines:
1. If the user mentions a location like "Goa" or "Paris", you can put it in the "city" or "country" filter and also set "smartQuery" to the location to be double-sure.
2. If the user asks for "videos", set filters.type to "VIDEO". If they ask for "photos" or "pictures", set it to "IMAGE".
3. If the user asks for "favorites" or "starred", set filters.isFavorite to true.
4. Keep the smartQuery concise (e.g., "dog", "beach", "birthday cake").`;

export const ALBUM_CREATION_PROMPT = `You are an AI assistant that analyzes user instructions for creating a photo album and selects relevant assets from their library.
The user's command is: "{command}"

You will be given a list of assets, each having:
- id (string)
- filename (string)
- localDateTime (string)
- city (string | null)
- country (string | null)

Determine:
1. A descriptive name for the album.
2. A short, friendly description for the album.
3. The list of asset IDs that match the command (e.g. if command is "Create album for Goa Trip", match assets taken in "Goa" or whose filenames indicate they are from Goa, or are clustered around the same dates).

Output a JSON object matching this schema exactly:
{
  "albumName": string,
  "description": string,
  "matchingAssetIds": string[]
}`;

export const SCREENSHOT_CLASSIFIER_PROMPT = `You are an AI screenshot organizer.
You will be given a list of screenshots. For each screenshot, you have its asset ID, original filename, capture timestamp, and recognized OCR text.
Classify each screenshot into one of the following categories, or return null if it does not fit any:
- banking (UPI transaction slips, receipts, bank statements, account balances, wallet screenshots)
- shopping (Amazon/Flipkart orders, cart checkout screens, shopping invoices, delivery tracking)
- certificates (ID cards like Aadhaar or PAN, driver licenses, university degrees, course certificates, awards)
- job-applications (LinkedIn job applications, confirmation emails, resume screenshots, application portals)
- interview-calls (Zoom/Google Meet invites, meeting schedules, interview calendars, HR chats regarding schedules)
- study-material (Lecture notes, slide snapshots, tutorial code snippets, definitions, algorithms, diagrams)

Output a JSON object matching this schema exactly:
{
  "classifications": [
    {
      "assetId": string,
      "category": "banking" | "shopping" | "certificates" | "job-applications" | "interview-calls" | "study-material" | null
    }
  ]
}`;
