# Godforge

A single-file pixel-art god sandbox. Shape worlds, raise kingdoms, start wars, and watch civilizations rise and fall.

Worlds run as long-lived simulations: procedural plate boundaries shape terrain and elevation, ocean-current patterns influence climate zones, and industry, forests, and fire shift climate over time. Weather changes habitats and harvests; custom species adapt under stress or go extinct, while predators interact with prey.

Societies progress from Tribal through Medieval, Industrial, Modern, and Futuristic eras. Control supports historical epoch restores, alternate future branches, and a cause-and-effect ledger comparing population, societies, technology, wildlife, and custom-species counts since player interventions. The Settings tab includes a species/pantheon/codex editor, artifact naming, and portable JSON world export/import. `window.GodForge` exposes a small v1 browser modding API for registering species, biomes, eras, pantheons, and historical entries.

GodForge is a static GitHub Pages game. Saves remain in the browser or can be transferred manually as files; account-based cross-session cloud saves require an authenticated backend and are not provided. Rendering uses the existing chunk-cached Canvas 2D engine with configurable entity caps; this release does not add WebGL or WebAssembly.

## Play

Open [Godforge](https://person616.github.io/GodForge/) in a modern desktop or mobile browser. Your settings and saved worlds stay in that browser using local storage and IndexedDB.

## Development

Open `index.html` directly in a browser, or serve this directory with any static web server. The game has no build step or runtime dependencies; Google Fonts are optional visual assets.

## Deployment

GitHub Actions deploys the site to GitHub Pages whenever changes are pushed to `main`. Enable Pages in repository settings and select **GitHub Actions** as the build and deployment source if it is not already enabled.