# Implementation Plan - MemoryMind AI

MemoryMind AI is a production-ready, dark-mode-first AI photo management dashboard. It integrates with your local or remote **Immich** instance and utilizes **Gemini 2.5 Flash** to perform AI-driven search, automatic album creation, and screenshot classification/organization.

---

## User Review Required

> [!IMPORTANT]
> **API Key Safety & CORS:** To prevent exposing the `IMMICH_API_KEY` and `GEMINI_API_KEY` to the client browser, all API calls to Immich and Gemini will be proxied through Next.js API Routes / Server Actions.
>
> **Docker Config:** A pre-configured `docker-compose.yml` for Immich will be provided in `docker/immich/` to allow easy local testing if you don't already have an Immich instance.

---

## Open Questions
- *No open questions at this stage.* We will assume standard local connection details for Immich (`http://localhost:2283`) as defaults, which can be modified via the Settings UI or `.env.local`.

---

## Proposed Changes

We will construct the application according to the requested directory structure. Below is the file breakdown:

### Configuration & Utilities

#### [NEW] [env.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/lib/env.ts)
Handles validation and parsing of environmental variables (`IMMICH_API_URL`, `IMMICH_API_KEY`, `GEMINI_API_KEY`) using Zod, ensuring safe server-side retrieval.

#### [NEW] [constants.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/lib/constants.ts)
Contains UI and API constants such as categories list, screenshot types, and route definitions.

#### [NEW] [validators.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/lib/validators.ts)
Zod schemas for API payloads (AI Search query, AI Album creation command, Screenshot classification categories, settings).

#### [NEW] [categories.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/config/categories.ts)
Configuration for screenshot organization categories (Banking, Shopping, Certificates, Job Applications, Interview Calls, Study Material) with default prompts and tags.

#### [NEW] [prompts.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/config/prompts.ts)
Prompts configuration file for Gemini (Search Intent parser, Album categorization prompt, Screenshot classifier).

---

### Type Definitions

#### [NEW] [asset.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/types/asset.ts)
TypeScript interfaces matching Immich's `AssetResponseDto` (id, filename, fileModifiedAt, localDateTime, type, width, height, isFavorite, exifInfo, ocrText).

#### [NEW] [album.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/types/album.ts)
TypeScript interfaces for Immich Albums (id, albumName, description, assetCount, assets).

#### [NEW] [search.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/types/search.ts)
TypeScript structures representing parsed AI Search intents and queries.

---

### External Services (Immich & Gemini)

#### [NEW] [client.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/immich/client.ts)
A centralized fetch wrapper for the Immich API that handles authentication (`x-api-key`), endpoint mapping, error handling, and file downloads/proxies.

#### [NEW] [assets.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/immich/assets.ts)
Methods to query assets from Immich, fetch candidate screenshots, retrieve asset details, and get OCR data (`GET /assets/{id}/ocr`).

#### [NEW] [albums.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/immich/albums.ts)
Methods to list albums (`GET /albums`), create albums (`POST /albums`), and add assets to albums (`PUT /albums/{id}/assets`).

#### [NEW] [search.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/immich/search.ts)
Methods for Immich semantic Smart Search (`POST /search/smart`) and metadata search (`POST /search/metadata`).

#### [NEW] [client.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/gemini/client.ts)
Initializes the Gemini API client using the new `@google/genai` or `@google/generative-ai` SDK.

#### [NEW] [search.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/gemini/search.ts)
Converts natural language queries into structured search parameters (e.g. deciding whether to perform smart semantic search or metadata-based filters).

#### [NEW] [classify.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/gemini/classify.ts)
Performs classification of screenshots based on metadata and OCR text into target categories, and determines asset selection for custom albums.

#### [NEW] [prompts.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/gemini/prompts.ts)
Helper functions to compile system instructions and user inputs for Gemini.

---

### Organizer Domain Services

#### [NEW] [screenshot.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/organizer/screenshot.ts)
Coordinates scan operations: finding screenshots, downloading OCR texts, batching them, and invoking Gemini classifier.

#### [NEW] [albums.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/services/organizer/albums.ts)
Manages checking for category albums and placing screenshots into their respective target albums in Immich.

---

### React Hooks (TanStack Query integrations)

#### [NEW] [useSearch.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/hooks/useSearch.ts)
Handles caching and state management for search queries.

#### [NEW] [useAlbums.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/hooks/useAlbums.ts)
Handles queries and mutations for listing, creating, and updating albums.

#### [NEW] [useOrganizer.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/hooks/useOrganizer.ts)
Manages state for screenshot scanning, categorization progress, and history.

---

### Next.js API Routes (Proxy & Orchestration)

#### [NEW] [route.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/api/assets/route.ts)
Proxies requests to Immich asset endpoints. Supports fetching the list of assets, downloading a thumbnail (`/api/assets?id=...&size=thumbnail`), or retrieving original files without exposing the `IMMICH_API_KEY`.

#### [NEW] [route.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/api/ai-search/route.ts)
Executes AI-powered search logic. Accepts natural language, queries Gemini, performs smart search on Immich, and returns matching assets.

#### [NEW] [route.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/api/create-album/route.ts)
Accepts commands like "Create album for Goa Trip", fetches relevant asset listings, classifies them using Gemini, creates an album in Immich, and adds the assets.

#### [NEW] [route.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/api/organize/route.ts)
Runs the screenshot scan, fetches OCR content, invokes classification, creates category albums, adds items, and returns a detailed execution summary.

---

### Server Actions

#### [NEW] [search.action.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/actions/search.action.ts)
Server Actions proxying search requests (alternative or auxiliary to API routes, useful for direct form actions).

#### [NEW] [album.action.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/actions/album.action.ts)
Server Action for manual and AI-assisted album creation.

#### [NEW] [organizer.action.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/actions/organizer.action.ts)
Server Action for initiating screenshot categorization.

---

### UI Components & Pages

#### [NEW] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/(dashboard)/page.tsx)
The SaaS dashboard home displaying widgets: Total Assets, Total Albums, Screenshot Count, and Recently Created Albums with cover grids.

#### [NEW] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/(dashboard)/search/page.tsx)
The AI Search page containing suggestion chips, a glowing search input, loading skeletons, and a responsive media gallery.

#### [NEW] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/(dashboard)/albums/page.tsx)
The Albums page displaying currently created albums, along with a top section for AI-driven natural language album creation.

#### [NEW] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/(dashboard)/organizer/page.tsx)
The Screenshot Organizer dashboard, containing scanned screenshot stats, categorization progress bars, category breakdown cards, and a primary action button.

#### [NEW] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/(dashboard)/settings/page.tsx)
Configuration settings for credentials and instance connectivity status (health check endpoint testing).

#### [MODIFY] [layout.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/layout.tsx)
Wraps the application in the TanStack Query client provider, and configures HTML, body, and fonts.

#### [MODIFY] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/page.tsx)
Redirects visitors to the dashboard home page.

#### [NEW] [Navbar.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/shared/Navbar.tsx) & [Sidebar.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/shared/Sidebar.tsx)
Sleek, glassmorphic sidebar/navigation panel supporting collapsable desktop views and mobile overlay panels.

#### [NEW] [Header.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/shared/Header.tsx) & [Loading.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/shared/Loading.tsx)
Global top header showing page titles and quick statuses, alongside full-page spinner and skeleton utilities.

#### [NEW] Reusable UI Components
Components in `src/components/dashboard`, `src/components/search`, `src/components/albums`, and `src/components/organizer` as defined in the request.

---

### Docker & Infrastructure

#### [NEW] [docker-compose.yml](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/docker/immich/docker-compose.yml)
A standalone docker-compose configuration for running Immich locally for testing.

#### [NEW] [.env.local](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/.env.local)
Local environment settings template mapping Immich URL, Immich API key, and Gemini API key.

---

## Verification Plan

### Automated Tests & Quality Controls
- **Build Checks:** Run `npm run build` (or `pnpm build`) to verify TypeScript compiler checks and Next.js compiler builds.
- **Lint Checks:** Run `pnpm lint` to check for syntax and formatting violations.

### Manual Verification
1. **Settings Page Connectivity:** Fill in the credentials and click "Test Connection" to confirm green lights for Immich and Gemini API instances.
2. **AI Search:** Enter "beach photos" or "dog photos", verify that it renders appropriate results returned from Immich Smart Search.
3. **AI Album Creation:** Type "Create album for College Events", verify that it creates an album and populates it with correct photos.
4. **Screenshot Organizer:** Click "Scan screenshots", watch the step-by-step progress, and verify screenshots are classified into new category albums on Immich.
