import { test } from "node:test";
import assert from "node:assert/strict";
import { isPerfectNumber2 } from "../src/isPerfectNumber2.mjs";

test("isPerfectNumber2: 6 and 28 are perfect", () => {
  assert.equal(isPerfectNumber2(6), true);
  assert.equal(isPerfectNumber2(28), true);
});

test("isPerfectNumber2: 12 and 1 are not perfect", () => {
  assert.equal(isPerfectNumber2(12), false);
  assert.equal(isPerfectNumber2(1), false);
});

test("isPerfectNumber2: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isPerfectNumber2: n must be a positive integer" };
  assert.throws(() => isPerfectNumber2(0), expected);
  assert.throws(() => isPerfectNumber2(-6), expected);
  assert.throws(() => isPerfectNumber2(1.5), expected);
});
