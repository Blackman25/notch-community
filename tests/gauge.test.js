const assert = require("node:assert/strict");
const { REFERENCE_MM, normalizeScale, pixelsFor } = require("../src/gauge.js");
assert.equal(REFERENCE_MM, 20);
assert.equal(normalizeScale(6), 6);
assert.equal(normalizeScale(2), 2);
assert.equal(normalizeScale(12), 12);
for (const bad of [null, "", "6", NaN, Infinity, -1, 0, 1.99, 12.01]) {
  assert.equal(normalizeScale(bad), null);
}
assert.equal(pixelsFor(REFERENCE_MM, 6), 120);
assert.equal(pixelsFor(0, 6), 0);
assert.equal(pixelsFor(30, 5), 150);
assert.equal(pixelsFor(2.5, 4), 10);
assert.throws(() => pixelsFor(-1, 6), RangeError);
assert.throws(() => pixelsFor(10, 0), RangeError);
assert.throws(() => pixelsFor(NaN, 6), RangeError);
console.log("Gauge unit tests passed.");
