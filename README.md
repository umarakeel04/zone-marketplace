# ZONE Marketplace — React + TypeScript + Vite

A standalone local-business and B2B/B2C marketplace prototype. The original ZONE Marketplace landing page, full-size interactive Canvas globe, animated informational sections, and ZONE Coins preview are retained. The directory has been added between the original trust strip and informational sections. The sticky gradient scroll-progress header contains marketplace-only navigation. It supports both `/` and `/zonemarketplace/`.

## Local development

Use an up-to-date Node.js 22 LTS (at least 22.6) or a newer compatible version. From the folder containing `package.json`:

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
- `src/components/Hero.tsx`: main keyword/city search and globe.
- `src/components/Directory.tsx`: category grid, filters, listings, details and enquiry.
- `src/components/RequirementFinder.tsx`: requirement matching and direct enquiry handoff.
- `src/components/CompareDialog.tsx`: responsive, accessible comparison table.
- `src/utils/storage.ts`: defensive bookmark and enquiry persistence.
- `src/components/CategoryIcon.tsx`: category identity icons.
- `src/components/Navbar.tsx`: sticky header, scroll progress and standalone navigation.
- `src/components/Footer.tsx`: marketplace-only footer.
- `src/styles/marketplace.css`: directory-specific visual styling and responsive layouts.
- The original StorySection, Three.js scenes and ZONE Coins components render below the directory; existing assets and interactions are retained.

## Test

```sh
npm run build
npm run test:unit
npx playwright install chromium
npm run test:e2e -- --reporter=html
npx playwright show-report
```

Run `npm test` for build, unit and end-to-end tests together. The 35 unit tests cover search, all category-city combinations, filters, sorting, comparison, requirements, opening-hour boundaries and storage edge cases. The 21 browser cases cover the full UI flows including mobile navigation, sticky header, and error handling. Set the optional `CHROMIUM_PATH` environment variable for a preinstalled Chromium binary. See [test cases and QA report](docs/TEST_CASES.md) for expected results, observed results and pending checks.

## Demo scope

All listing names, addresses (city/locality only), ratings, reviews, prices, quantities and business hours are illustrative. The frontend has no database, authentication, actual vendor verification, GPS/distance search, payments or external lead delivery. Integrate an approved backend API/database and real vendor data for production. No third-party directory data was copied.
