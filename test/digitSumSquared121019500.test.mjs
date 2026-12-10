import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared121019500 } from "../src/digitSumSquared121019500.mjs";

test("digitSumSquared121019500 returns the square of the digit sum, ignoring sign", () => {
  assert.equal(digitSumSquared121019500(0), 0);
  assert.equal(digitSumSquared121019500(7), 49);
  assert.equal(digitSumSquared121019500(123), 36);
  assert.equal(digitSumSquared121019500(-45), 81);
});

test("digitSumSquared121019500 throws RangeError for a non-integer", () => {
  assert.throws(() => digitSumSquared121019500(1.5), RangeError);
});
