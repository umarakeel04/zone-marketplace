# ZONE Marketplace — React + TypeScript + Vite

A local-business marketplace prototype with fictional listings. Search by city and keyword, preview a sector in the ZONE Window or explore the globe. The directory follows the demo notice, with Three.js informational sections and a ZONE Coins preview below it. Both `/` and `/zonemarketplace/` are supported.

## Local development

Use an up-to-date Node.js 22 LTS (at least 22.13) or Node.js 24 or newer. From the folder containing `package.json`:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. For a production build:

```sh
npm run build
npm run preview
```

Static hosting serves `dist/`, including both entry HTML files and bundled assets.

## Code quality checks

```sh
npm run lint         # ESLint: check source, tests and configuration files
npm run lint:fix     # Automatically fix supported lint issues; review the diff
npm run typecheck    # TypeScript: check types without emitting JavaScript
npm run check        # Run both checks; fail if either reports an issue
```

- `eslint.config.js` uses ESLint's flat config, the recommended JavaScript and TypeScript rules, and React Hooks rules (including effect dependencies). Lint warnings also fail the check. Generated builds and test reports are excluded.
- `tsconfig.json` retains strict checking for the React app. `tsconfig.tools.json` extends it to check Vite/Playwright configuration and unit/end-to-end tests, including their Node types.
- The production build runs both checks before Vite bundles the site, and `npm test` runs that build before the unit and browser tests. If either check fails, the build stops so the failing code is not bundled.

For example, an unused variable or a variable declared with `let` that is never reassigned can trigger a lint error; assigning a string to a variable typed as a number triggers a type error. Fix the diagnostic and rerun `npm run check` before pushing changes. These checks supplement runtime testing; they do not guarantee that the UI or business logic works correctly.

## The ZONE Window

Use Previous and Next or swipe horizontally to preview textiles, restaurants and electronics. The Explore action applies the category for the current city. Previewing leaves the search and directory alone. Select Explore globe to switch views.

Drag the featured products or focus the rotation control and use the arrow keys. Home or Reset returns to the starting angle. Each product has a textured relief surface in Three.js, designed for small changes in viewpoint. The search stays in place while the lights, objects and page colours change. The active palette follows the visitor into a business profile and back within the same page session.

Move the pointer without pressing a button to shift the lighting and viewpoint. Scroll in either direction to move the product layers independently. On phones, scroll vertically or swipe horizontally on the artwork. The gallery, category shelf, listing images, informational models and coin case also respond to movement.

The page still supports search, layered poster movement and scene selection without WebGL. Reduced motion disables automatic changes in viewpoint and skips scene transitions. Direct keyboard and drag controls remain available. See the [redesign notes](docs/redesign.md) and [artwork credits](docs/assets.md).

## Features

- 14 categories and 168 explicitly fictional businesses, spanning Coimbatore, Chennai, Bengaluru, Hyderabad, Mumbai and Delhi.
- Category tiles, normalized keyword and city search, locality/business type/rating filters, removable filter chips, sorting, result counts and load more.
- Side-by-side comparison of two or three listings, preserved across filters until cleared or the page is refreshed.
- Guided product/service requirement matcher with preferred category/city, optional quantity, ranked matches and prefilled demo enquiry.
- Sample business opening hours calculated in IST, open-now and rating shortcuts, and schedules in listing details/comparison.
- Listing details, product/service tags, illustrative prices, sample ratings and minimum order quantities.
- Robust bookmarks saved to browser local storage and a validated simulated enquiry form with duplicate-submit protection that saves a local demo record. Neither sends anything to a real business.
- Responsive navigation and filters, accessible keyboard controls, empty states and sticky scroll progress.

## Source guide

- `src/App.tsx`: shared query/filter/listing/saved state.
- `src/data/marketplace.ts`: category definitions, sample city/locality data, seed records, typed filters and pure filter/sort function.
- `src/components/Hero.tsx` holds the search form and switches between the globe and showcase.
- `src/data/sectors.ts` connects the three scenes directly to directory categories.
- `src/components/SectorStage.tsx` supplies the poster and controls. The adjacent `createWindow.ts`, `useWindowStudio.ts` and `useWindowMotion.ts` handle WebGL, lifecycle and timing.
- `src/components/pageMotion.ts` tracks the pointer and scroll position for visible artwork. `src/styles/motion.css` applies those values to the image layers.
- `src/components/Directory.tsx`: category grid, filters, listings, details and enquiry.
- `src/components/RequirementFinder.tsx`: requirement matching and direct enquiry handoff.
- `src/components/CompareDialog.tsx`: responsive, accessible comparison table.
- `src/utils/storage.ts`: defensive bookmark and enquiry persistence.
- `src/components/CategoryIcon.tsx`: category identity icons.
- `src/components/Navbar.tsx`: sticky header, scroll progress and standalone navigation.
- `src/components/Footer.tsx`: marketplace-only footer.
- `src/styles/marketplace.css`: directory-specific visual styling and responsive layouts.
- `src/styles/window.css` defines the colour system and responsive product layouts. `src/styles/market.css` carries those colours through the directory and business pages.
- `src/data/artwork.ts` maps products and businesses to local images.
- StorySection, the three informational models and ZONE Coins appear below the directory.

## Test

```sh
npm run build
npm run test:unit
npx playwright install chromium
npm run test:e2e -- --reporter=html
npx playwright show-report
```

Run `npm test` for build, unit and end-to-end tests together. Set the optional `CHROMIUM_PATH` environment variable for a preinstalled Chromium binary. See [current checks and measurements](docs/progress.md) and the [earlier test report](docs/TEST_CASES.md).

## Demo scope

All listing names, addresses (city/locality only), ratings, reviews, prices, quantities and business hours are illustrative. The frontend has no database, authentication, actual vendor verification, GPS/distance search, payments or external lead delivery. Integrate an approved backend API/database and real vendor data for production. No third-party directory data was copied.
