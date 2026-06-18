# Implementation Plan - Redesign Photos and Albums Pages (Google Photos Inspired)

Redesign `http://localhost:3000/photos` and `http://localhost:3000/albums` to align with the core dark theme of MemoryMind AI while incorporating the signature design patterns of Google Photos: a fluid justified image gallery, minimal margins and gutters, sticky date headers, and a sliding interactive Exif metadata panel in the lightbox.

---

## User Review Required

> [!IMPORTANT]
> The redesign will replace the current square grid layout for photos with a justified flex layout. Photos will retain their natural aspect ratios rather than being cropped into squares.
>
> In the Lightbox (photo modal), we are introducing a side-sliding **Exif Info Panel** similar to Google Photos. The panel can be toggled via an "Info" button, and will slide in from the right to display rich details (dimensions, size, location details, camera settings, etc.) without cluttering the screen.

---

## Proposed Changes

We will modify components in both the `photos` and `albums` modules, as well as the types and helper styles.

### 1. Types & Core System

#### [MODIFY] [asset.ts](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/types/asset.ts)
- Add `width` and `height` optional properties to the `ImmichAsset` type definition to allow layout engine calculations.

---

### 2. Photos & Gallery Layout Component

#### [MODIFY] [AssetCard.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/search/AssetCard.tsx)
- Modify the thumbnail element to work within a justified flex container.
- Accept optional dynamic calculation of aspect ratio (using its `width` and `height` properties, falling back to dynamic image `onLoad` detection if not present).
- Implement Google Photos-like hover effects: no borders, clean corners, zoom transition, and a subtle selection-like hover gradient with basic metadata.
- Implement the sliding **Exif Info Panel** in the Dialog (lightbox):
  - Add an Info button in the top/bottom menu.
  - Implement a sidebar panel that slides in from the right, displaying:
    - **Date & Time** (beautifully formatted)
    - **File details**: Filename, size (formatted), resolution, Megapixels calculation.
    - **Camera details**: Model, lens, aperture, exposure time, ISO (displayed with clean icons).
    - **Location info**: City, country, and a clickable link to Google Maps if latitude/longitude are available.
  - Handle responsiveness: on mobile, the info panel overlays the screen, while on desktop it slides in and pushes the main image to the left.

#### [MODIFY] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/\(dashboard\)/photos/page.tsx)
- Replace the rigid CSS Grid (`grid-cols-2 md:grid-cols-3...`) with a fluid flexbox justified container.
- Use a `flex flex-wrap gap-1.5` layout where each item has `flex-grow` proportional to its aspect ratio, creating a clean, tight, justified gallery.
- Style the date headers to be sticky, semi-transparent (`backdrop-blur-md`), and float elegantly as the user scrolls.

---

### 3. Albums Gallery Component

#### [MODIFY] [AlbumCard.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/albums/AlbumCard.tsx)
- Redesign the Album Card to follow the Google Photos layout style:
  - The card will be borderless with a clean dark background.
  - The text details (Title, Item count, description) will sit cleanly *below* the cover image container rather than inside padded borders.
  - The cover image container will have a smooth hover zoom effect.
  - In the Album details dialog, implement the same justified flex photo gallery layout as the main photos page.

#### [MODIFY] [AlbumGrid.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/components/albums/AlbumGrid.tsx)
- Adjust the layout and spacing to support the borderless card style.

#### [MODIFY] [page.tsx](file:///c:/Users/Pratham/Desktop/Development/memorymind-ai/src/app/\(dashboard\)/albums/page.tsx)
- Redesign the header layout to feel integrated and clean.

---

## Verification Plan

### Automated Verification
- Run a TypeScript compile check to ensure no type errors were introduced:
  `pnpm tsc --noEmit`
- Run the Next.js development server to test page loads:
  `npm run dev` or `pnpm dev`

### Manual Verification
- Navigating to `/photos` and `/albums` using the local server.
- Verify the justified photo layout displays correctly across different screen sizes (responsive check).
- Click on photos to open the lightbox, toggle the Exif Info Panel, and verify Exif data is formatted and rendered cleanly.
- Verify that albums have a clean hover scale transition and that opening an album displays its photos in a justified gallery.
