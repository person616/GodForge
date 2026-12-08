const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const page = readFileSync(join(__dirname, "..", "index.html"), "utf8");
const duration = page.match(/const SKIP_DURATION=(\d+);/);
const target = page.match(/function skipTarget\(skip,now\)\{[^}]*\}/);

assert.ok(duration, "skip duration is defined in index.html");
assert.ok(target, "skip target calculation is defined in index.html");
const skipDuration = Number(duration[1]);
const skipTarget = vm.runInNewContext(`(${target[0]})`);

test("one- and ten-year skips share the six-second schedule", () => {
  assert.equal(skipDuration, 6000);

  for (const total of [200, 2000]) {
    const skip = { total, startedAt: 1000, duration: skipDuration };
    assert.equal(skipTarget(skip, 1000), 0);
    assert.equal(skipTarget(skip, 2500), total * 0.25);
    assert.equal(skipTarget(skip, 4000), total * 0.5);
    assert.equal(skipTarget(skip, 7000), total);
    assert.equal(skipTarget(skip, 9000), total);
    assert.equal(skipTarget(skip, 500), 0);
  }
});
