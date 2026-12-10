import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin121019501 } from "../src/digitMaxPlusMin121019501.mjs";

test("digitMaxPlusMin121019501 is the largest digit plus the smallest", () => {
  assert.equal(digitMaxPlusMin121019501(0), 0);
  assert.equal(digitMaxPlusMin121019501(7), 14);
  assert.equal(digitMaxPlusMin121019501(193), 10);
});

test("digitMaxPlusMin121019501 ignores the sign", () => {
  assert.equal(digitMaxPlusMin121019501(-52), 7);
});

test("digitMaxPlusMin121019501 throws a RangeError for a non-integer", () => {
  assert.throws(() => digitMaxPlusMin121019501(1.5), RangeError);
});
