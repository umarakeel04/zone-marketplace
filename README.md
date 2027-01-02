# ZONE Marketplace V3.7

This package contains the Next.js source, local artwork, tests and a static build in `out/`. The marketplace uses fictional businesses. Both `/` and `/zonemarketplace/` are supported.

## Preview the packaged build

Extract the ZIP first. From the folder containing `package.json`, run the following commands with Node.js 22.13+ or 24 LTS.

```sh
npm ci
npm run preview
```

Visit http://127.0.0.1:4173/ in a browser. The preview server serves `out/` over HTTP. Run `npm run build` after editing the source to update that directory.

A Git checkout excludes `out/`. Run `npm run build` before the first preview of a checkout.

## What changed in V3.7

- Around Coimbatore appears between categories and Explore businesses. Choosing a city updates the three featured branches. View all and Filters open the local directory. Search and category links still go directly to results.
- On smaller screens the three cards share a horizontal row. Use a swipe or tab through the controls to explore them.
- Hand-drawn headings include a heart for local picks, an arrow under businesses and a sparkle in About. The marks draw on entry and stay static when reduced motion is enabled.

## What changed in V3.6.1

- On portrait screens up to 640px wide, the hero plays a six-second 720 × 1280 loop (2.47 MB) muted and inline. Other screens keep the balanced 1600 × 900 video. The poster remains visible until playback starts. The video pauses when the hero leaves the viewport or the tab is hidden.
- Reduced motion and browsers reporting Data Saver wait for explicit playback. Tap Play if the browser blocks autoplay. The preview server caches both videos for seven days. When replacing either file, update its version in `src/components/HeroMotion.tsx`.
- Similar businesses excludes every branch of the current business. It recommends four distinct businesses, prioritising the same city, then category and rating.
- Find the right business filters branches by the supplied criteria before grouping them. Each result lets you select a matching city. The enquiry form receives that branch, quantity and preferred date. The earliest allowed date is today in India.
- Short phone screens use a more compact ZONE Window. The floating menu moves aside when it would cover product thumbnails or form actions.

## What changed in V3.6

- Phones up to 640px wide use a dedicated portrait WebP. The full-screen hero keeps the balanced desktop video and a single mint underline. A subtle shade behind the heading improves contrast during playback.
- The 14 category tiles use local photography. The directory follows the grid and the duplicate Local picks section is gone. About uses photographs, and the compact coin viewer still supports drag and keyboard controls.
- **Explore** in ZONE Window carries the product and title into matching results using the View Transition API. The results heading receives focus. Browsers without the API and visitors who prefer reduced motion get the results immediately.
- Under **My enquiries**, choose **Delete**, then **Delete enquiry** to remove one local record. Cancel keeps it. Removing the most recent submission also resets its confirmation on the open business page.
- The static export includes a shared social image, per-page metadata, a sitemap and a robots file. The sitemap lists the home page, the business index and 168 branch pages. The alternate home route and filter parameters share the root canonical URL.

### Production URLs

The default public origin is `https://zone-marketplace-production.up.railway.app`. Set `NEXT_PUBLIC_SITE_URL` to the public origin before running `npm run build` for a different domain. Serve the complete `out/` directory from the site root. The build generates `sitemap.xml` and `robots.txt` after static export. The development server skips this step.

## Earlier releases

### V3.5.1

The six-second hero loop now uses the balanced 1600 × 900, 30 fps MP4 (3.18 MB). The poster appears while the video loads. Phones up to 640px wide and visitors who prefer reduced motion can start playback on demand. Desktop playback pauses outside the viewport.

For static hosting, set `Cache-Control: public, max-age=604800` on `/v3/hero.mp4` and `/v3/hero-phone.mp4` and include the query string in the cache key.

### V3.5

- Listings follow Categories. The shorter ZONE Window keeps all five previews. Suppliers replaces Coins in the dock. A compact Coins banner and one About section with three topics follow the supplier form.
- Applied search terms, city, category, sort and filters are shareable in the URL. Browser Back restores the selected branch, scroll position and expanded results. Bookmarks and saved enquiries remain specific to the current browser.
- Search recognises common synonyms and unambiguous single edits in product names. Minimum quantities accept grouped digits and flag incompatible units. Select a price unit in Filters to sort mixed results by price. Comparison now includes delivery, availability and response time.
- Choose **My enquiries** from the menu to review saved demo enquiries. Expected dates use India time and must be today or later. Enquiries stay in local storage and are never sent to suppliers.
- The exported home pages and all 168 business pages contain HTML and page titles before JavaScript runs. The footer links to `/business/`, which lists every branch. Existing `?business=` links still work with JavaScript enabled. Serve nested `index.html` files at their directory paths.
- The search combobox and social links have accessible labels and states. The footer year advances automatically.

### V3.4.1

- The hero fills the visible viewport with square corners at the top of the page. Its lower corners round as you scroll and straighten when you return to the top.
- Section corners now use 2% of the viewport width, with a minimum of 14px and a maximum of 32px.

### V3.4

- Rounded edges connect the opening scene, ZONE Window, categories, local picks and ZONE Coins. The corners match the selected product background.
- Hand-drawn accents trace around the headings as they enter view. Reduced motion shows the finished drawings immediately.
- The floating menu follows these sections and moves aside if it would cover local enquiry or comparison buttons. Farther down the page, it hides on downward scroll and returns on upward scroll.
- Listing cards retain the V3.3 design.

### V3.3

- Marketplace, Vendors and Customers use dark backgrounds, interactive 3D models with glowing orbits, and feature cards that swing into place. The pause button stops the orbit animation.
- Local picks and directory listings show category and city labels, prices and enquiry actions. Hover with a mouse for tilt, zoom and a light sweep. Reduced motion disables these effects.
- Scroll down to hide the floating menu. Scroll up, open the header menu or use the keyboard to bring it back.
- Search totals count businesses once across cities. Select a city on a listing to change the branch. The matching form checks for a product or service when submitted.
- The light sections use off-white with violet actions. Dark sections use near-black with mint accents. The product backgrounds and category colours remain distinct.

### V3.2

- All 14 category buttons fall into place again when the grid leaves the screen and returns from either direction. Keyboard focus settles the buttons immediately.
- ZONE Window pairs each product with related artwork. Electronics has sound waves and earbuds, Restaurants has steam and curry leaves, Textiles has a spool and gold thread, Groceries has leaves and droplets, and Gifts has ribbons and confetti.
- ZONE Coins keeps a single silver coin with moving teal and violet light trails. Select the coin or **View the coin** to open the full-screen view. Drag horizontally, or focus the coin and press the arrow keys to rotate. Home resets it. Close with Escape or the close button.
- Reduced motion keeps the new backgrounds still and disables automatic drops.

### V3.1

- The opening search uses a six-second 3D background loop from the V3 demo. The video contains only artwork. The heading, city selector, suggestions, search button and floating links are HTML controls.
- The ZONE Window is now a separate section with five product previews.
- Local picks show three demo businesses for the selected city. With All India selected, the preview highlights Coimbatore. Searches still cover all six cities until a location is chosen. View all and Filters open the full directory for the highlighted city.
- ZONE Coins shows one silver coin. Select the coin or View the coin to open the close-up.
- The opening hero is the only main search section. After ZONE Coins, the category shortcuts lead into the requirement matcher and full directory. The Go local and Discover featured businesses sections have been removed.
- `public/v3/` holds the rendered motion files and compact WebP artwork. No rendering tools or external media services are required to run the site. The page pauses playback outside the viewport and respects the browser's reduced-motion preference. The opening controls also include a pause button.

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

Scroll past the hero to use the ZONE Window, or choose Categories to skip the product preview. Use the picker, arrow buttons or a horizontal swipe to preview Electronics, Restaurants, Textiles, Groceries and Gifts. The Explore button applies the current category and city to the directory. Previewing alone leaves the directory filters unchanged.

Move the cursor to tilt the product or drag it to adjust the viewing angle. With the product focused, the arrow keys adjust the angle and Home resets it. Use the 360° button to play a two-second turntable video on demand. Vertical scrolling never seeks a video or selects a new product.

GSAP animates deliberate slide changes. Reduced motion switches scenes immediately, and ScrollTrigger stops playback when the ZONE Window leaves the viewport. Serve the export at the domain root with byte-range support, including the `/zonemarketplace/` route. The local preview server supports these requests.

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
- `src/components/Hero.tsx` holds the hero search form and the ZONE Window copy.
- `src/components/SketchWord.tsx` draws the hero underline.
- `src/components/HeroMotion.tsx` manages opening video playback.
- `src/components/exploreWindow.ts` handles the transition to filtered listings.
- `src/components/EnquiryHistory.tsx` displays and removes browser-local demo enquiries.
- `src/components/PageHead.tsx` supplies canonical and social metadata. `scripts/discovery.mjs` reads the exported canonical links to generate the sitemap and robots file.
- `src/styles/combined.css` contains the V3 opening layout. Shared colours are in `src/styles/window.css`, and `src/styles/refresh.css` covers the updated cards, navigation and About sections.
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
- `src/utils/navigation.ts` handles branch URLs and filter parameters. `src/pages/business/` exports the index and individual locations.
- `src/styles/directory-flow.css` sets the compact section layouts and the enquiry history dialog.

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
