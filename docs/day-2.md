# Phase 1 · Day 2 review

The first screen now gives search five columns and the globe seven. Both use a 6vw outer margin until the spread reaches 1,550 px. At 900 px and below, the order is title, search, globe and Browse Categories. On short phones the city gets its own row, leaving the keyword field room to type. At 200% Chromium zoom the entire form is visible without scrolling.

## Changed files since Day 1

- `src/main.tsx` loads `src/styles/opening.css` after the directory styles. It defines the type scale, palette, gutters, focus ring, motion, breakpoints and shared sticky header height. `src/styles/design.css` and `src/styles/marketplace.css` shed the conflicting rules listed below.
- `src/components/Hero.tsx` groups the city and keyword controls, keeps the hint still, exposes the active suggestion and restores focus after clearing the field.
- `src/components/Navbar.tsx` keeps Discover, Categories, Listings and Saved visible. Below 1200 px, five secondary links move into a menu. Opening focuses Featured. Escape returns focus to the toggle. Selection, outside focus or an outside click dismisses the menu. `src/App.tsx` preserves the requested hash when leaving a business page and supports Back.
- `src/components/Globe.tsx` and `src/components/globeSurface.ts` draw a rotating relief map with cached projection and lighting. Reduced motion starts it paused. The original point map loads if the new texture fails. The Three.js sections, data and saved storage keys are unchanged.
- `tests/marketplace.spec.ts` adds UI-27 through UI-29 for keyboard navigation, short phones, category shortcuts and business history. `docs/progress.md` and this report record the results.

## CSS audit

| File | Removed redundant rules or moved to the opening stylesheet |
| --- | --- |
| `design.css` | Global `nav`, `nav.open`, `nav a:nth-child(5)`, `header .cta`, `h1`, `h1 span`, `canvas` and `canvas:active`. Removed the header and hero from shared layout groups. Scoped generic `form`, `form:focus-within` and `form button` styles away from the search form. |
| `design.css` | Old `.hero`, `.hero:before`, `.copy`, `.copy p`, `.art`, `.node`, `.node:after`, `.controls`, `#pause`, `.popular` and `.popular button` rules, their mobile overrides and `@keyframes fade`. |
| `marketplace.css` | Obsolete `.hero-location`, `.hero-location-row`, `.hero-location-prominent`, `.hero-location-meta`, `.hero-location-eyebrow`, their children and `.hero-search-icon`. |
| `marketplace.css` | Duplicate `.hero:before`, `.hero .copy p`, `.hero form button`, `.hero .hero-search-form`, `.hero .hero-search-clear`, `.hero .hero-search-submit`, `.site-header nav`, `.site-header nav.open`, `#menu` and `.saved-nav` overrides. Removed the two conflicting `#requirements` offsets. Search suggestions and chips now live with the form. |
| `sections.css` | Reviewed. No conflicting opening rules. No changes. |
| `depth.css` | Absent from the Day 1 checkout. The uploaded ZIP exceeded the import limit, so any separate version in that archive remains unreviewed. |

## Verification

`npm run check`, six focused browser cases and `CHROMIUM_PATH=/usr/bin/chromium npm test` passed on Node 24.22.3. The full run built both entries and passed 43 unit and 29 browser tests. No existing assertions were weakened.

| Chromium viewport | Day 1 search bottom | Day 2 search bottom | Day 2 header |
| --- | ---: | ---: | ---: |
| 320 × 568 | 449 | 420 | 100 |
| 390 × 844 | 468 | 409 | 100 |
| 768 × 1024 | 504 | 430 | 72 |
| 1024 × 768 | 536 | 458 | 72 |
| 1440 × 900 | 614 | 613 | 80 |
| 1440 × 900 at 200% zoom | 504 | 327 | 72 |

Measurements in CSS pixels from the top of the viewport, rounded to the nearest pixel. The zoom capture uses a 720 × 450 layout and 2× pixel density. The separate visual review pairs Day 1 and Day 2 at these six sizes using reduced motion. All twelve captures had zero console or page errors. At phone widths, offscreen Featured tabs scroll within their own strip.

- No page overflow, overlapping primary navigation or offscreen search form in 18 layouts from 320 to 1920 px. At 390 × 844, all eight navigation targets landed at or below the 100 px header.
- Tested Escape, Enter, arrow keys, focus return, outside dismissal, paused and moving globe, drag, reversible rotation, and a failed texture request on `/zonemarketplace/`. Hotels still opened 12 results. Coimbatore with “cotton fabric” returned one business and Clear all restored 168.
- Contrast ratios for ivory on the brightest green, brass on emerald, and charcoal on ivory are 6.02∶1, 7.97∶1 and 16.24∶1 respectively. The search hint on ivory is 6.10∶1.
- Local Chromium emulation only. Physical devices, Safari and Firefox were not tested. The written reference notes informed the design because the recordings were unavailable. No publication or Day 3 work.

## Assets and performance

- `src/assets/atlas.webp` is a 2048 × 1024 material map derived from [Natural Earth land](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_land.geojson), [lakes](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_lakes.geojson) and [shaded relief](https://naturalearth.s3.amazonaws.com/50m_raster/SR_50M.zip) at 1∶50 million. The [source data is public domain](https://www.naturalearthdata.com/about/terms-of-use/). The map combines coastline shading, relief and a graticule. Route lines are decorative.
- `src/assets/instrument-serif-italic.woff2` is the local Latin italic 400 face from [Fontsource](https://fontsource.org/fonts/instrument-serif). The [SIL Open Font License](../public/instrument-serif-OFL.txt) ships with it.
- The main JavaScript file shrank from 442,161 to 353,408 bytes by loading the point data on demand. The new map adds 191,984 bytes and the font adds 21,528 bytes. The opening therefore downloads more data overall. No dependency changes. Vite still warns about the existing 510,002-byte lazy Three.js chunk.
