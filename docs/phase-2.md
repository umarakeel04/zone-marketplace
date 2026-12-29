> Historical report for the previous design. The current version is described in [the redesign notes](redesign.md).

# The ZONE Window • Phase 2

Local increment on the verified Day 2 project. The earlier large source ZIP could not be compared, so this work continues on the GitHub-based Day 2 tree. No changes were pushed to Railway or GitHub.

## Day 3 • Studio stills

Added src/data/sectors.ts, src/assets/window/, src/components/SectorStage.tsx and src/styles/window.css. Initially mounted the stage after Hero in App.tsx to check the still and category handoff in isolation. See [asset notes](assets.md) for origins, formats and visual checks.

Production build including lint and both strict TypeScript configurations passed, along with 43 unit tests. Inspected the desktop, tablet and phone stills. Keyboard activation of Explore textiles with Coimbatore selected returned the correct local category on each. Both deployment paths were exercised.

Suggested commit — Add original product stills and typed sector definitions

## Day 4 • A single opening view

Moved the stage into Hero.tsx alongside the existing form. Updated opening.css, window.css, the stage, tests/marketplace.spec.ts and tests/window.spec.ts. Added local Anton with its license. Only one of the globe and product stages is mounted. The Globe component and category handler are unchanged. The brightest part of the lighting is behind the decorative word and product. Ivory on the three base colours has contrast ratios of 11.30, 10.92 and 14.43 to one respectively. Brass on the same colours measures 7.97, 7.70 and 10.17 to one.

Build, checks and 43 unit tests passed. Three existing and three new browser tests passed. Compared listings before and after previewing the scenes with Coimbatore and “cotton fabric” entered. Only explicit category selection changed the directory. Each action produced the two corresponding local listings. Checked three viewport sizes, keyboard, reduced motion and returning from the globe.

Suggested commit — Combine the searchable opening, sector previews and globe switch

## Day 5 • Interactive studio

Added createWindow.ts and useWindowStudio.ts. Updated SectorStage.tsx, window.css and tests/window.spec.ts. The square perspective camera uses a vertical field of view of 32°. A closed lathe creates a 2.00 outer diameter, 1.72 inner diameter and 0.12 depth with 0.015 bevels. A procedural studio environment, strip reflections and a roughness map give the annulus its brushed finish. A soft elliptical contact shadow grounds the objects.

The cloth uses a 152 × 144 subdivided fold surface with a woven bump map and a projected original textile texture. The other subjects use photographic planes and limited parallax. They cannot be spun around to see the back. The canvas is sized to the product layer, capped at 1.75× density and 1200 pixels per side. The poster remains visible until a render succeeds. The globe replaces the whole stage. Cleanup releases geometries, textures, materials, renderer and observers.

Checks, build, 43 unit tests and both focused browser tests passed. Inspected the three target sizes plus front and oblique ring views. Verified drag bounds, keyboard arrows, Home, Reset and the same category actions with WebGL disabled. A draw counter held at 20 calls during offscreen and simulated hidden-tab input. One tablet run exceeded the local harness's five-second listing timeout under concurrent software rendering. The same check passed alone and in the next daily run.

Suggested commit — Render the ZONE Window on demand with a responsive still fallback

## Day 6 • Direction and interaction

Added useWindowMotion.ts and updated the stage, studio, opening and window styles, and browser tests. One requestAnimationFrame loop samples the transition. It also runs backwards when the visitor reverses a change in progress. Newer choices invalidate pending requests. A decoded poster or prepared object is required before proceeding. If both fail the old scene and its working action remain available. A swipe moves between scenes while vertical gestures keep native scrolling. Reduced motion skips the timeline.

| Time in ms | Visible change |
| --- | --- |
| 0–180 | The caption fades and the subject recedes |
| 120–440 | The aperture closes as the ring turns edge-on |
| 180–650 | The studio wash and reflected colour blend |
| 440 | The hidden label and action switch in the same React render |
| 440–820 | The ring opens around the new subject |
| 510–900 | The word follows the object and the caption settles |

Eight labelled captures use controlled browser frame timestamps. At 0, 440 and 900 ms, the respective actions were Explore textiles, Explore restaurants at zero opacity, and Explore restaurants at full opacity. Header and search form bounds were identical across all eight captures. These are visual timing checks, not a hardware frame-rate benchmark.

### Scope and verification

Final npm test passed lint, both strict TypeScript checks, Vite build, 43 unit tests and 38 browser tests. This includes 29 existing marketplace tests and nine new window tests. The new cases cover each sector, the globe switch, pointer and keyboard rotation, the poster fallback, rapid requests while typing, stale downloads, asset failures and touch behaviour. The last test used emulated touch events for left and right swipes and vertical page scroll.

Checked Chromium at 390 × 844, 768 × 1024 and 1440 × 900 throughout the four days. A further sweep of 19 widths from 320 to 1920 px with WebGL disabled found no horizontal page overflow. The search controls stayed in the first viewport and the action stayed separate from the arrow buttons. Tested the root and /zonemarketplace/ paths. No Safari, Firefox, physical mobile or real GPU frame-rate test was run.

The initial LOOM posters cost 56,008 bytes on small screens and 199,922 bytes on desktop. The full weave image loads separately when the stage becomes visible. Other sectors are fetched on demand. Vite still warns that the shared, dynamically imported Three.js module is over 500 kB. It measures 506.15 kB minified and 128.81 kB gzipped. No new runtime dependency was added.

The evidence download includes the review HTML, timing measurements, per-day screenshots and logs, changed files compared with Day 2, and original image masters. The source download excludes build products, image masters, test output and node_modules. Use npm ci then npm run dev in the extracted project.

Suggested commit — Synchronize reversible scene transitions, touch gestures and category actions

Next in the brief is Phase 3, Day 7, covering scroll and category discovery. That work and deployment remain outside this increment.
