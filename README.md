# ZONE Marketplace — React + TypeScript

This is a migration of the supplied ZONE Marketplace landing-page prototype, preserving its visual design, local assets, interactive Canvas globe, Three.js models, feature-network diagrams, category search preview and responsive navigation. The original static JavaScript scripts and custom Node HTTP server are replaced with React components, TypeScript and Vite. Both `/` and `/zonemarketplace/` work in the development and production builds.

## Getting started (Windows PowerShell / macOS / Linux)

Use Node.js 22 LTS or a newer compatible release. Open this project folder (the folder containing `package.json`) in VS Code, then run:

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal (typically http://127.0.0.1:5173/ or http://127.0.0.1:5173/zonemarketplace/). Do not open the HTML file directly; Vite compiles the TSX source.

## Production build

```sh
npm run build
npm run preview
```

The build generates `dist/`, with both entry HTML files and bundled assets. Deploy **the contents of dist/** to your static hosting provider. For a root-domain deployment the existing `/zonemarketplace/` entry is included; configure your host to serve directory index files. No database or server-side application is required by this frontend prototype.

## Stack

- React + TypeScript: component UI, typed props, state, refs and effect lifecycles.
- Vite: local development with hot reload and production bundling.
- CSS: the original responsive layout, animations and design, including the locally hosted Manrope font.
- Canvas 2D: the hero globe's geographic points, routes and animation. This does not use WebGL or an external map service.
- Three.js (WebGL): original 3D geometry, materials, lighting and orthographic cameras. Scenes load on demand near the viewport and fall back to included PNGs when WebGL is not supported.
- Lucide React: common UI/feature icons. Original social-brand SVGs are retained in the footer.
- npm: dependency and script management. The lockfile pins the installed versions.

## Source structure

```
src/
  App.tsx                    Root composition and shared search state
  main.tsx                   React entry point
  components/
    Navbar.tsx               Sticky navigation, scroll progress and mobile menu
    Hero.tsx                 Hero, search input and quick links
    Globe.tsx                Canvas globe, rotation, animation and hotspots
    StorySection.tsx         Reusable marketplace/vendor/customer feature sections
    Scene3D.tsx              React lifecycle and interaction for each 3D scene
    createScene.ts           Three.js geometry, scene, renderer and cleanup
    SearchDialog.tsx         Search results popup using local mock data
    ZoneCoins.tsx            ZONE Coin section and native modal
    Footer.tsx               Links, contact and social icons
  data/
    categories.ts            Typed mock categories and search function
    earth.ts                 Original geographic coordinate data
    stories.ts               Content for all three feature sections
  assets/                    Original PNG graphics and font
  styles/                    Original CSS styling and animations
tests/
  marketplace.spec.ts        Playwright browser regression tests
public/
  licenses.txt               Preserved source asset/library notices
```

## Testing

```sh
npm run typecheck
npx playwright install chromium
npm test
```

The Playwright suite builds the project, starts Vite preview and verifies category search, empty states, globe controls, WebGL scenes, feature selection, coin preview, mobile navigation, WebGL fallback and sticky-header scroll progress. If you use a preinstalled Chromium binary, set the optional `CHROMIUM_PATH` environment variable to its executable path.

## Scope and next steps

This is a frontend-only landing-page prototype. Search operates on five hardcoded category examples in `src/data/categories.ts`. Buttons linking to IDZONE pages retain their external destinations. Vendor authentication, actual listings, verification, lead management, database, payment and rewards operations are **not implemented**. Integrate an approved backend API later to turn the prototype into an operational marketplace.

The Vite build may report a chunk-size warning for the lazy-loaded Three.js renderer; the build completes successfully. Graphics and the original high-resolution coin image intentionally remain local.
