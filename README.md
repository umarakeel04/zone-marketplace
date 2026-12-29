# ZONE Marketplace — Next.js, React and TypeScript

A local-business marketplace prototype with fictional listings. Search by city and keyword or preview a category in the ZONE Window. The directory follows the demo notice, with Three.js informational sections and a ZONE Coins preview below it. Both `/` and `/zonemarketplace/` are supported.

## Local development

Use an up-to-date Node.js 22 LTS (at least 22.13) or Node.js 24 or newer. From the folder containing `package.json`:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Next.js. For a production build:

```sh
npm run build
npm run preview
```

Static hosting serves `out/`, including both entry HTML files and bundled assets.

## Code quality checks

```sh
npm run lint         # ESLint: check source, tests and configuration files
npm run lint:fix     # Automatically fix supported lint issues; review the diff
npm run typecheck    # TypeScript: check types without emitting JavaScript
npm run check        # Run both checks; fail if either reports an issue
```

- `eslint.config.js` uses ESLint's flat config, the recommended JavaScript and TypeScript rules, and React Hooks rules (including effect dependencies). Lint warnings also fail the check. Generated builds and test reports are excluded.
- `tsconfig.json` retains strict checking for the React app. `tsconfig.tools.json` extends it to check Playwright configuration and unit/end-to-end tests, including their Node types.
- The production build runs both checks before Next.js builds the site, and `npm test` runs that build before the unit and browser tests. If either check fails, the build stops so the failing code is not bundled.

For example, an unused variable or a variable declared with `let` that is never reassigned can trigger a lint error; assigning a string to a variable typed as a number triggers a type error. Fix the diagnostic and rerun `npm run check` before pushing changes. These checks supplement runtime testing; they do not guarantee that the UI or business logic works correctly.

## The ZONE Window

The hero is one screen tall. Scroll down to browse categories, or use the Categories link. Use the picker, arrow buttons or a horizontal swipe to preview Electronics, Restaurants, Textiles, Groceries and Gifts. The Explore button applies the current category and city to the directory. Previewing alone leaves the directory filters unchanged.

Move the cursor to tilt the product or drag it to adjust the viewing angle. With the product focused, the arrow keys adjust the angle and Home resets it. Use the 360° button to play a two-second turntable video on demand. Vertical scrolling never seeks a video or selects a new product.

GSAP animates deliberate slide changes. Reduced motion switches scenes immediately, and ScrollTrigger stops playback when the hero leaves the viewport. Serve the export at the domain root with byte-range support, including the `/zonemarketplace/` route. The local preview server supports these requests.

## Features

- 14 categories and 168 fictional branches of 28 businesses, spanning Coimbatore, Chennai, Bengaluru, Hyderabad, Mumbai and Delhi.
- Category tiles, normalized keyword and city search, locality/business type/rating filters, removable filter chips, sorting, result counts and load more.
- The directory groups matching demo branches by business name after filtering and sorting. The highest-ranked match appears first. Choose another city on the card to save, compare or enquire about that branch.
- Hover over a card or activate More to reveal products, availability, opening status, delivery, response time and Compare over the photo. Escape closes the panel. Reduced motion disables tilt, sliding and the photo flight to the comparison tray.
- Side-by-side comparison of two or three listings, preserved across filters until cleared or the page is refreshed.
- Guided product/service requirement matcher with preferred category/city, optional quantity, ranked matches and prefilled demo enquiry.
- Sample business opening hours calculated in IST, open-now and rating shortcuts, and schedules in listing details/comparison.
- Listing details, product/service tags, illustrative prices, sample ratings and minimum order quantities.
- Robust bookmarks saved to browser local storage and a validated simulated enquiry form with duplicate-submit protection that saves a local demo record. Neither sends anything to a real business.
- Responsive navigation and filters, accessible keyboard controls, empty states and sticky scroll progress.

## Source guide

- `src/App.tsx`: shared query/filter/listing/saved state.
- `src/data/marketplace.ts`: category definitions, sample city/locality data, seed records, typed filters and pure filter/sort function.
- `src/components/Hero.tsx` holds the city picker, search form and category action.
- `src/data/sectors.ts` connects the five scenes directly to directory categories.
- `src/components/SectorStage.tsx` handles the product picker, poster loading and turntable playback.
- `src/components/pageMotion.ts` tracks the pointer and scroll position for visible artwork. `src/styles/motion.css` applies those values to the image layers.
- `src/components/Directory.tsx`: category grid, filters and grouped results.
- `src/components/ListingCard.tsx` and `ComparisonTray.tsx` handle branch selection and comparisons.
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

Run `npm test` for build, unit and end-to-end tests together. Set the optional `CHROMIUM_PATH` environment variable for a preinstalled Chromium binary. Earlier checks are archived in [progress](docs/progress.md) and the [test report](docs/TEST_CASES.md).

## Demo scope

All listing names, addresses (city/locality only), ratings, reviews, prices, quantities and business hours are illustrative. The frontend has no database, authentication, actual vendor verification, GPS/distance search, payments or external lead delivery. Integrate an approved backend API/database and real vendor data for production. No third-party directory data was copied.
