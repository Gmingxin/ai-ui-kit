import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { attach, clampWidth, estimateTextWidth } =
  createRequire(import.meta.url)("../src/glass-select.js");

test("width hugs the label plus padding, clamped to min/max", () => {
  assert.equal(clampWidth(60), 112); // 60 + 52 padding
  assert.equal(clampWidth(10), 96); // floor: still reads as a control
  assert.equal(clampWidth(900), 320); // ceiling: truncates, no layout push
  assert.equal(clampWidth(60.2), 113); // fractional text width rounds up
  assert.equal(clampWidth(60, { padding: 40, min: 80, max: 200 }), 100);
});

test("fallback estimate counts CJK as full-width, Latin as ~half", () => {
  assert.equal(estimateTextWidth("深度思考", 14), 56);
  assert.ok(Math.abs(estimateTextWidth("Auto", 14) - 29.12) < 0.01);
  assert.equal(estimateTextWidth("", 14), 0);
});

test("attach rejects non-select elements", () => {
  assert.throws(() => attach(null), /<select>/);
  assert.throws(() => attach({ tagName: "DIV" }), /<select>/);
});
