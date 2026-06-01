# Chroma — Personal Color Analysis

An AI-powered web app that identifies your personal color season from a single photo.

## Overview

Chroma uses Claude's vision capabilities to analyse your skin undertone, eye color, hair color, and contrast level, then classifies you into one of the 12 color seasons. Results are presented as a downloadable, shareable "Chroma Card" — a Pantone-style identity card showing your season palette.

## Tech Stack

- **React** + **Vite**
- **Tailwind CSS**
- **Claude API** (`claude-sonnet-4-20250514`) — image analysis
- **html2canvas** — card PNG export
- Browser `getUserMedia` API — camera capture

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API key

The app calls the Anthropic API directly from the browser. For local development, the API key is handled by the Anthropic SDK proxy. For production, you should proxy the API call through your own backend to avoid exposing credentials.

If running against the API directly, add your key to the fetch headers in `src/lib/analysis.js`:

```js
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'YOUR_KEY_HERE',          // add this
  'anthropic-version': '2023-06-01',      // add this
},
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
  pages/
    Landing.jsx       # Home screen
    Capture.jsx       # Camera capture + upload
    Processing.jsx    # Animated analysis screen
    Reveal.jsx        # Season card reveal
  components/
    ChromaCard.jsx    # The shareable identity card
  hooks/
    useCamera.js      # Camera stream + frame capture
  lib/
    analysis.js       # Claude API call
    seasons.js        # 12-season data (palettes, descriptions)
    lighting.js       # Lighting quality detection
```

## The 12-Season System

Seasonal color analysis classifies people by three dimensions:

| Dimension | Values |
|---|---|
| Hue (undertone) | Warm / Cool |
| Value (depth) | Light / Medium / Deep |
| Chroma (intensity) | Clear / Muted / Vivid |

The 12 seasons: True Spring, Light Spring, Bright Spring, True Summer, Light Summer, Soft Summer, True Autumn, Dark Autumn, Soft Autumn, True Winter, Dark Winter, Bright Winter.

## Roadmap

### Phase 2
- Season community pages (member counts, style icons, celebrity examples)
- Shopping integration via affiliate APIs
- High-res PNG export optimised for Instagram Stories

### Phase 3
- AR try-on via WANNA / Perfect Corp SDK

## Design System

- **Fonts**: Cormorant Garamond (display) + DM Sans (body)
- **Brand accent**: `#D4537E` (dusty rose)
- **Card surface**: `#F9F7F2` (always warm off-white — does not invert in dark mode)
- **Motif**: Pantone paint card + corner bracket frames

## Open Questions

- **Auth**: MVP is anonymous with `sessionStorage`. Add accounts for Phase 2.
- **Fallback**: If Claude cannot determine a season, the app returns the closest match with a note.
- **Card personalisation**: Currently palette-only. Name field planned for Phase 2.
