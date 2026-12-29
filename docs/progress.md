# IDZONE · Pointer and scroll interaction

The new [motion layer](motion.md) links pointer position and scroll progress to the three hero compositions, globe, category products, business photographs, requirement graphic, gallery, informational models and coin case. Search, form fields and navigation stay in place. Keyboard and drag controls remain independent of the camera. Users can turn on reduced motion at any point.

- Final `npm test` passed lint, strict TypeScript checks, the production build, 43 unit tests and 43 Chromium browser tests.
- Tested both entry routes, 69 fallback layouts, and touch swipes with WebGL at 390 × 844. The hero stopped issuing WebGL draws once settled, while offscreen and with reduced motion active.
- Chromium used software WebGL and emulated touch. Hardware frame rates and other browser engines still need a device check.
- The source ZIP includes project files, local assets and tests. The package manifest, lockfile, directory data and storage code match the previous redesign.
- No release or remote repository update was made.

# IDZONE · Marketplace redesign

The user requested a complete visual revision after Phase 2. The new product-led composition replaces the ring in LOOM, TABLE and SOUND, including the fallback artwork. The selected palette follows the user from discovery through the business page, matching, comparisons, informational scenes, coins and footer. Existing directory content, storage and dependencies are unchanged.

- Local source only. GitHub and Railway remain unchanged.
- `npm test` passed ESLint, both strict TypeScript checks, the Vite production build, 43 unit tests and 40 Playwright tests.
- Inspected three WebGL scenes at 390 × 844, 768 × 1024 and 1440 × 900, plus 69 fallback layouts across 23 widths. Tested both entry routes, keyboard, touch emulation, reduced motion, reverse animation, the gallery and the coin close-up.
- [Implementation notes](redesign.md) list the changes, measurements, remaining hardware checks and proposed commit. [Artwork notes](assets.md) explain provenance.
- Earlier daily reports below describe their own builds.

# The ZONE Window · Phase 2

Days 3–6 were completed locally in sequence on the Day 2 tree. GitHub and Railway remain unchanged. The five recordings are now available and were reviewed. See the [Phase 2 report](phase-2.md) for implementation details and the [asset notes](assets.md) for provenance.

- Day 3 added original LOOM, TABLE and SOUND stills, responsive WebP exports and typed directory actions.
- Day 4 integrated the gallery with search, popular shortcuts, category browsing, requirements and the optional globe.
- Day 5 added on-demand Three.js rendering, drag and keyboard controls and the static fallback.
- Day 6 added reversible 900 ms changes, a single scene and action swap, horizontal touch input and reduced motion.
- Final npm test passed lint, strict TypeScript, production build, 43 unit tests and 38 Chromium tests. Both entry routes passed. Reviewed all three requested viewports and 19 WebGL-disabled widths. Physical devices and other browser engines remain untested.
- The lazy Three.js chunk still triggers the Vite size advisory. The next planned work is Phase 3, Day 7. No release was requested.

# The ZONE Window · Phase 1

## Day 2 · Art direction and responsive layout

Implemented and verified locally on the Day 1 checkout. GitHub and Railway are unchanged. See the [Day 2 report](day-2.md) for changed files, removed selectors, assets and measurements.

- The emerald opening uses a five-column search area and seven-column globe. Small screens put search before the artwork. The primary links stay visible and Escape returns focus to the compact menu button.
- Lint, strict TypeScript, production build, 43 unit tests and 29 Chromium tests passed. Checked 18 widths, 200% zoom, keyboard navigation, reduced motion, all eight header anchors and both entry paths.
- The uploaded archive and recordings remain unavailable. The next scheduled task is the Day 3 LOOM still. Work stopped after Day 2.

Suggested commit — `Build a responsive emerald marketplace hero and keyboard-friendly navigation`

## Day 1 · Baseline and opening copy

28 December 2026 (IST) · Tested locally. GitHub and Railway are unchanged.

### Working version

Started from a clean [main at 23897a8](https://github.com/umarakeel04/zone-marketplace/commit/23897a81b964ac19aed4b8b64af1483faa2cec1b). Both entry HTML files, main JavaScript and CSS built from this commit matched the [Railway site](https://zone-marketplace-production-65c699b3.up.railway.app/) byte for byte. This confirms the served frontend content. Railway deployment metadata was unavailable.

The live DOM went from the globe to the trust strip and directory. Neither the checkout nor production rendered `SectorStage`. The master prompt describes an additional stage after Hero in the ZIP. The upload exceeded the 32 MiB import limit, so the archive could not be compared or ported. Only the written fashion and sushi reference notes were available.

### Local changes

- `Hero.tsx` retains the H1 and search labels. The line now reads “Find local shops, suppliers and services across India.” A fictional-listings label appears above the H1. The notice replaces the verification promises and explains that enquiries stay on the device.
- `App.tsx`, `BusinessDetailPage.tsx`, `Scene3D.tsx` and `data/stories.ts` distinguish fictional profiles from proposed verification, messaging and analytics. The data, storage keys and Three.js rendering are unchanged.
- `styles/design.css` and `styles/marketplace.css` remove the old trust strip styles and set the notice to 15 px. On ivory, the body text has 16.24∶1 contrast and the emerald label has 11.30∶1.
- Both entry HTML files reference `public/favicon.svg`. `tests/marketplace.spec.ts` adds UI-26. The README links to this report.

### Measurements and checks

Node 24.22.3 meets the README requirement. Used npm 11.19.1, `npm ci`, Playwright 1.66.1 and installed Chromium 156.0.8078.79 via `CHROMIUM_PATH=/usr/bin/chromium`. No dependency changes.

| Check | Baseline | Day 1 |
| --- | --- | --- |
| ESLint, strict TypeScript and Vite production build | Pass | Pass |
| Unit tests | 43/43 | 43/43 |
| Browser tests | 25/25 | 26/26 |
| Local initial JS transfer / compressed body | 132,174 / 131,874 B | 131,836 / 131,536 B |
| Decoded initial JS | 442,872 B | 442,161 B |
| Hero image | 0 B | 0 B |
| Initial console errors | Desktop favicon 404 | None at all three sizes |

Measured cold loads before scrolling in fresh headless Chromium contexts at 1× pixel density. The table uses Resource Timing on the local Vite production preview. Railway used Brotli and transferred 108,219 B of JS including overhead, with no initial console errors. The globe uses a 1,100 × 1,100 Canvas drawing surface. The lazy Three.js chunk remains 510,002 B, triggering the existing Vite size warning.

Ran `npm run check`, focused browser tests UI-23 and UI-26, and full `npm test`. Reproduced a pre-existing Escape bug on the original build. Chromium cleared the query and reopened discovery. Escape now dismisses suggestions and preserves the query and focus.

| Emulated viewport | Full notice top before → after | Keyboard and reduced motion |
| --- | --- | --- |
| 390 × 844 | 1,129 → 932 px | Pass |
| 768 × 1024 | 1,253 → 1,138 px | Pass |
| 1440 × 900 | 904 → 774 px | Pass |

At all three sizes the demo label and search controls fit the first screen without horizontal overflow. The full notice follows the globe. Verified Tab navigation, Escape, Enter, paused globe and reversible arrow-key rotation. Coimbatore + “cotton fabric” returned one fictional supplier, Loomcrest Textiles. Clear all reset city and keyword and restored 168 results, nine initially visible. Both `/` and `/zonemarketplace/` passed. No physical-device testing.
