import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { splitChunks } = createRequire(import.meta.url)("../src/streaming-text.js");

test("latin words stay whole, whitespace preserved", () => {
  assert.deepEqual(splitChunks("hello  world"), ["hello", "  ", "world"]);
});

test("CJK characters reveal one by one", () => {
  assert.deepEqual(splitChunks("你好世界"), ["你", "好", "世", "界"]);
});

test("mixed text round-trips exactly", () => {
  const s = "Streaming 流式输出, no jitter.\n第二行 done.";
  assert.equal(splitChunks(s).join(""), s);
});

test("empty input yields no chunks", () => {
  assert.deepEqual(splitChunks(""), []);
  assert.deepEqual(splitChunks(null), []);
});
