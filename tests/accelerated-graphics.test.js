const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");

const page = readFileSync(join(__dirname, "..", "index.html"), "utf8");

test("accelerated graphics defaults off and persists with settings", () => {
  assert.match(page, /accelGraphics:false/);
  assert.match(page, /localStorage\.getItem\("gf_settings"\)/);
  assert.match(page, /localStorage\.setItem\("gf_settings",JSON\.stringify\(S\)\)/);
  assert.match(page, /S\.accelGraphics=S\.accelGraphics===true/);
  assert.match(page, /sw\("accelGraphics","Accelerated Graphics"\)/);
});

test("the lighting canvas renders only when enabled and clears on disable", () => {
  assert.match(page, /<canvas id="lightingCanvas" aria-hidden="true"><\/canvas>/);
  assert.match(page, /if\(S\.accelGraphics\)renderLightingPass\(/);
  assert.match(page, /function clearLightingPass\(\)\{[^}]*lightCtx\.clearRect/);
  assert.match(page, /if\(k==="accelGraphics"\)\{refreshAcceleratedCaches\(S\.accelGraphics\);if\(!S\.accelGraphics\)clearLightingPass\(\);render\(0\)\}/);
});

test("accelerated detail caches are high resolution, layered under entities, and released when disabled", () => {
  assert.match(page, /function buildTileDetailCache\(\)\{if\(tileDetailSpr\)return;const size=T\*4/);
  assert.match(page, /if\(S\.accelGraphics\)\{drawAcceleratedDetails\(tx0,ty0,tx1,ty1\);drawAcceleratedStructures\(tx0,ty0,tx1,ty1\)\}/);
  assert.match(page, /function refreshAcceleratedCaches\(active\)\{if\(active\)buildTileDetailCache\(\);else tileDetailSpr=null;rebuildStructureCacheMode\(\)\}/);
  assert.match(page, /pixelScale=S\.accelGraphics\?3:1/);
  assert.match(page, /function rebuildStructureCacheMode\(\)\{structSpr\.clear\(\)/);
});

test("lighting canvases and lava flow constants are declared for strict-mode startup", () => {
  assert.match(page, /let [^;\n]*\blightCv\b[^;\n]*\blightCtx\b[^;\n]*\blightDpr\b[^;\n]*\blightVisible\b/);
  assert.match(page, /LAVA_FLOW_MAX_TILES\s*=\s*48/);
  assert.match(page, /LAVA_FLOW_DAYS\s*=\s*10/);
  assert.match(page, /LAVA_COOL_DAYS\s*=\s*1/);
  assert.match(page, /LAVA_ORE_CHANCE\s*=\s*\.04/);
});
