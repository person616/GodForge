# Godforge

A single-file pixel-art god sandbox. Shape worlds, raise kingdoms, start wars, and watch civilizations rise and fall.

Worlds run as long-lived simulations: procedural plate boundaries shape terrain and elevation, ocean-current patterns influence climate zones, and industry, forests, and fire shift climate over time. Weather changes habitats and harvests; custom species adapt under stress or go extinct, while predators interact with prey.

Societies progress from Tribal through Medieval, Industrial, Modern, and Futuristic eras. Control supports historical epoch restores, alternate future branches, and a cause-and-effect ledger comparing population, societies, technology, wildlife, and custom-species counts since player interventions. The Settings tab includes a species/pantheon/codex editor, artifact naming, and portable JSON world export/import. `window.GodForge` exposes a small v1 browser modding API for registering species, biomes, eras, pantheons, and historical entries.

GodForge is a static GitHub Pages game. Saves remain in the browser or can be transferred manually as files; account-based cross-session cloud saves require an authenticated backend and are not provided. Rendering uses the existing chunk-cached Canvas 2D engine with configurable entity caps; this release does not add WebGL or WebAssembly. Optional **Accelerated Graphics** in Settings adds supersampled terrain and structure detail plus a 2D lighting pass; it is off by default.

Ambient weather is limited to rain and snow: it does not create random storms, lightning strikes, or weather-started wildfires. Lightning and fire remain available through deliberate divine tools and world events.

## Sea travel

Coastal villages can cross water in every era. Tribal villages lash together log **rafts** to ferry settlers to nearby islands and to fish the shallows; harbor towns send **colonist galleons**, **fishing boats**, **merchant ships** and **raid longships**. Crews are real villagers taken from the settlement, and each boat is drawn with its passengers, a kingdom flag and a wake.

## Early trade

Trade starts in the tribal era. Coastal villages build a small **pier** and send **trade rafts** to other coastal villages (even rival kingdoms), carrying crates, furs and sacks. Each trip pays wealth and happiness, swaps surplus wood, stone and metal, builds relations between kingdoms, and passes knowledge from the more advanced village to the less advanced one — with an extra boost while either village is still in the Tribal era. Harbors and merchant ships take over as towns advance.

## World War, raiders and modern warfare

The Control tab holds the divine **World War** decree. Declaring it drags every living society into total war and keeps them there: no separate peace, alliance or vassalage is possible while it burns, trade and harvests wither, wealth drains, unrest climbs and new revolts break out. Only the deity can lift it, or the war grinds on until fewer than two banners remain. Quick-launch fates also include a fortified **World War** scenario.

Outside the great wars, **bandits** camp in the wilds and rob caravans or raid villages, while **pirates** in skull-and-crossbones longships hunt merchant shipping. Both can be fought by local garrisons or smitten directly.

Nukes unlock in the Industrial era. Jets actively bomb targets, and industrial or later towns at war field **tanks**, **military trucks** and **gunship helicopters**; tanks shell enemy positions, trucks and gunships lay down gunfire, and helicopters deploy soldiers. The Nukes tab adds the exotic **Death Laser** and **Shrapnel Bomb**, with radioactive launch banners, rising bomb clouds, shockwaves and falling debris. Battles now throw muzzle flashes, tracers, blood and impact sparks.

Bombed, razed or disaster-struck districts leave **refugee camps** whose people gradually resettle into nearby towns. Towns can also build **markets** for wealth, **hospitals** for health and happiness, and **watchtowers** for security.

## Inspector

Click a person for a full sheet: society and government, HP, mood, life span, faith, two personality traits, home town, birth year, parent, children and kills. Click claimed ground to see the land report plus a card for the society that owns it (government and ruler, population mix, mood, era, resources, belief, relations). Unclaimed ground reports terrain, biome, climate, movement, wildlife, ore and the nearest town.

## Historical civilizations

The Civilians tab can found ten ready-made realms — Egypt, Sparta, Athens, Rome, Vikings, Feudal France, the Mongol Horde, Industrial Britain, the Modern USA and a Star Federation — each with its own capital, government, era, army and colors. Place them close together and they will fight.

## Play

Open [Godforge](https://person616.github.io/GodForge/) in a modern desktop or mobile browser. Your settings and saved worlds stay in that browser using local storage and IndexedDB.
The +1 and +10 year controls each advance the simulation over about six seconds, with short batches to keep the page responsive.

## Development

Open `index.html` directly in a browser, or serve this directory with any static web server. The game has no build step or runtime dependencies; Google Fonts are optional visual assets.
Run the regression tests with `node --test`.

## Deployment

GitHub Actions deploys the site to GitHub Pages whenever changes are pushed to `main`. Enable Pages in repository settings and select **GitHub Actions** as the build and deployment source if it is not already enabled.
