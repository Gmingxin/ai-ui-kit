import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { formatTokens, formatCost, costFor } =
  createRequire(import.meta.url)("../src/token-ticker.js");

test("formatTokens scales without jittery precision", () => {
  assert.equal(formatTokens(0), "0");
  assert.equal(formatTokens(999), "999");
  assert.equal(formatTokens(1280), "1.28k");
  assert.equal(formatTokens(128000), "128k");
  assert.equal(formatTokens(1500000), "1.5M");
});

test("formatCost never fakes sub-cent precision", () => {
  assert.equal(formatCost(0), "$0.00");
  assert.equal(formatCost(0.004), "< $0.01");
  assert.equal(formatCost(0.256), "$0.256");
  assert.equal(formatCost(12.3), "$12.30");
});

test("costFor is linear and clamps negatives", () => {
  assert.equal(costFor(1000, 0.002), 0.002);
  assert.equal(costFor(-5, 0.002), 0);
  assert.equal(costFor(1000, 0), 0);
});
