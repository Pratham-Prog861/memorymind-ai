import { NextResponse, NextRequest } from "next/server";
import { parseSearchQuery } from "@/services/gemini/search";
import { smartSearch } from "@/services/immich/search";
import { listAssets } from "@/services/immich/assets";
import { searchInputSchema } from "@/lib/validators";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = searchInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid search input. Query must be a non-empty string." },
        { status: 400 }
      );
    }

    const { query } = parsed.data;

    // 1. Send query to Gemini to parse search intent
    const intent = await parseSearchQuery(query);
    console.log("AI Parsed Intent:", intent);

    // Prepare filters - remove null values so Immich API isn't confused
    const cleanFilters: Record<string, any> = {};
    if (intent.filters) {
      Object.entries(intent.filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined) {
          cleanFilters[key] = val;
        }
      });
    }

    let assets = [];

    // 2. Fetch from Immich based on the intent type
    if (intent.type === "smart" && intent.smartQuery) {
      assets = await smartSearch(intent.smartQuery, cleanFilters, 1, 100);
    } else {
      assets = await listAssets(cleanFilters, 1, 100);
    }

    return NextResponse.json(assets);
  } catch (error: any) {
    console.error("AI Search API Route error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during AI Search." },
      { status: 500 }
    );
  }
}
