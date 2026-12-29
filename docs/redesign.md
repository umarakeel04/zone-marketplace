# IDZONE · The ZONE Window

## Design rationale

The products themselves frame the search. Cotton, cloth folds and a woven bag introduce textiles. Dosa, chutney and curry leaves introduce restaurants. Headphones, a portable speaker and an earbud introduce electronics. The centred title, city and search stay in the same place during each change. Choosing Explore applies the current category. Visitors can try different scenes without losing their search.

The page uses a shared colour palette for navigation, search suggestions, categories, featured businesses, matching, filters, listings, comparison, profiles, the three information sections, rewards and footer. Stories use full Three.js models. The hero uses textured, contoured surfaces with limited rotation from −10° to +15°. They are designed to be seen from the front. The 14 category miniatures are WebP images with CSS perspective on hover.

The same fictional records and demo enquiry behaviour remain in place. Bookmarks and demo enquiries stay in this browser. Refreshing starts the scene selection at LOOM. Opening and returning from a business within the same app keeps the active scene.

## Implementation

| Files | Purpose |
| --- | --- |
| src/App.tsx, src/main.tsx, src/data/sectors.ts | Scene selection, shared palette, entry styles and typed category links |
| src/components/Hero.tsx, SectorStage.tsx | Centred search, responsive stills, keyboard, pointer and touch controls |
| src/components/createWindow.ts, useWindowStudio.ts, useWindowMotion.ts | Depth meshes, lights, rendering, offscreen pausing, resizing, motion and error recovery |
| src/components/Globe.tsx, globeSurface.ts | Palette-aware water and category shortcuts |
| src/components/Directory.tsx, FeaturedBusinesses.tsx, ListingMedia.tsx, RequirementFinder.tsx, BusinessDetailPage.tsx | Category shelf, featured rail, directory, matching, profile imagery and gallery |
| src/components/StorySection.tsx, Scene3D.tsx, createScene.ts, ZoneCoins.tsx, Footer.tsx | Interactive explanations, coin preview and footer navigation |
| src/data/artwork.ts, src/assets/, public/ | Local image selection, artwork, typeface, licence and favicon |
| src/styles/ | Colour tokens, responsive navigation, stage, content layouts and interaction states |
| vite.config.ts, tests/window.spec.ts | Independent caching of Three.js core and renderer, palette and mobile regression coverage |

The artwork and references are documented in [assets.md](assets.md). There are no changes to dependencies, the listing data, pricing, matching or saved data format.

## Verification

- Chromium 156 on Linux with Playwright 1.66.1. The root and /zonemarketplace/ routes load the same production bundle.
- Inspected LOOM, TABLE and SOUND with WebGL at 390 × 844, 768 × 1024 and 1440 × 900. Captured desktop and phone pages and profiles. All three informational canvases mounted, the coin opened and closed, and all local images decoded.
- With WebGL disabled, 23 widths between 320 and 1920 px passed on each of three scenes. There was no page overflow. The form remained in the initial viewport, with separate arrow, category and globe targets.
- All four slides of a sample business fit at 320, 390, 768, 961, 1090 and 1440 px. Slide height stayed fixed within each tested width.
- Eight sampled animation frames across 900 ms retained the same search and header bounds. The caption and category action changed together at 440 ms. Reversing the transition restored LOOM and its category action.
- The 3,312,183-byte coin PNG is retained in source. The build serves a 78,616-byte WebP. The dynamically loaded Three.js core and renderer output 52.33 kB and 78.50 kB gzip respectively. The initial app script is 116.77 kB gzip.
- The WebGL checks used SwiftShader. Device GPU frame rates, Safari, Firefox and physical phones remain unmeasured. The video is a timed capture of browser frames, so it cannot establish device performance.

## Colour checks

WCAG relative luminance ratios calculated from the sRGB tokens, rounded to two places. These comparisons cover the listed colour pairs only.

| Scene | Accent | Tint | Heading on full tint | Accent on header | Secondary text on header |
| --- | --- | --- | ---: | ---: | ---: |
| LOOM | #075641 | #B4E4CE | 11.85 | 7.85 | 5.63 |
| TABLE | #9D3421 | #FFC5A2 | 10.79 | 6.29 | 5.43 |
| SOUND | #293C8E | #C0CFFA | 11.04 | 8.69 | 5.62 |

## Handoff

Run `npm ci` and `npm run dev` from the project folder. Run `npm test` after installing Playwright Chromium, or set `CHROMIUM_PATH` to an installed Chromium executable. No publishing step was run. The next useful check is a real-device review of gestures and WebGL performance on iOS and Android before release.

Suggested commit message

```
Redesign IDZONE around interactive product scenes and a shared marketplace palette
```
