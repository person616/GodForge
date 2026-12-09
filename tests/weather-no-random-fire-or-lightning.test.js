const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");

const page = readFileSync(join(__dirname, "..", "index.html"), "utf8");
const weatherStart = page.indexOf("function weatherTick(dt){");
const weatherEnd = page.indexOf("/* --- named heroes:", weatherStart);

assert.notEqual(weatherStart, -1, "weather simulation is defined in index.html");
assert.notEqual(weatherEnd, -1, "weather simulation has a clear end");
const weatherTick = page.slice(weatherStart, weatherEnd);

test("ambient weather cannot trigger lightning or start wildfires", () => {
  assert.doesNotMatch(weatherTick, /lightningStrike|ignite\s*\(/);
  assert.match(weatherTick, /kind:cold\?"snow":"rain"/);
  assert.doesNotMatch(weatherTick, /kind:[^,}]*"storm"/);
});
