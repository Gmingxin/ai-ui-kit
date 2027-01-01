import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { isBackdropClick } = createRequire(import.meta.url)("../src/glass-dialog.js");

const rect = { left: 100, right: 400, top: 80, bottom: 320 };

test("click inside the dialog box is not a backdrop click", () => {
  assert.equal(isBackdropClick(rect, 250, 200), false);
  assert.equal(isBackdropClick(rect, 100, 80), false); // corner counts as inside
  assert.equal(isBackdropClick(rect, 400, 320), false);
});

test("click outside any edge is a backdrop click", () => {
  assert.equal(isBackdropClick(rect, 99, 200), true);
  assert.equal(isBackdropClick(rect, 401, 200), true);
  assert.equal(isBackdropClick(rect, 250, 79), true);
  assert.equal(isBackdropClick(rect, 250, 321), true);
});

test("attach rejects non-dialog elements", () => {
  const { attach } = createRequire(import.meta.url)("../src/glass-dialog.js");
  assert.throws(() => attach(null), /<dialog>/);
  assert.throws(() => attach({}), /<dialog>/);
});
