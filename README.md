# ZONE Marketplace — React + TypeScript + Vite

A standalone local-business and B2B/B2C marketplace prototype. ZONE's dark theme and interactive Canvas globe remain, with marketplace-only navigation and the sticky gradient scroll-progress header. It supports both `/` and `/zonemarketplace/`.

## Local development

Use Node.js 22 LTS or a compatible newer version. From the folder containing `package.json`:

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
- Category tiles, keyword and city search, locality/business type/rating filters, sorting, result counts and load more.
- Listing details, product/service tags, illustrative prices, sample ratings and minimum order quantities.
- Bookmarks saved to browser local storage and a simulated enquiry form that saves a local demo record. Neither sends anything to a real business.
- Responsive navigation and filters, accessible keyboard controls, empty states and sticky scroll progress.

## Source guide

- `src/App.tsx`: shared query/filter/listing/saved state.
- `src/data/marketplace.ts`: category definitions, sample city/locality data, seed records, typed filters and pure filter/sort function.
- `src/components/Hero.tsx`: main keyword/city search and globe.
- `src/components/Directory.tsx`: category grid, filters, listings, details and enquiry.
- `src/components/CategoryIcon.tsx`: category identity icons.
- `src/components/Navbar.tsx`: sticky header, scroll progress and standalone navigation.
- `src/components/Footer.tsx`: marketplace-only footer.
- `src/styles/marketplace.css`: directory-specific visual styling and responsive layouts.
- The original informational story, Three.js scenes and ZONE Coins components remain in the source but are not rendered by the search-first directory UI.

## Test

```sh
npm run typecheck
npx playwright install chromium
npm test
```

Tests cover filters, category selection, bookmark persistence, enquiries, result states, load more, sticky header and mobile navigation. Set the optional `CHROMIUM_PATH` environment variable for a preinstalled Chromium binary.

## Demo scope

All listing names, addresses (city/locality only), ratings, reviews, prices and quantities are illustrative. The frontend has no database, authentication, actual vendor verification, GPS/distance search, payments or external lead delivery. Integrate an approved backend API/database and real vendor data for production. No third-party directory data was copied.
