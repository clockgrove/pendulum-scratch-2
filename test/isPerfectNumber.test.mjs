import { test } from "node:test";
import assert from "node:assert/strict";
import { isPerfectNumber } from "../src/isPerfectNumber.mjs";

test("isPerfectNumber: 6 and 28 are perfect", () => {
  assert.equal(isPerfectNumber(6), true);
  assert.equal(isPerfectNumber(28), true);
});

test("isPerfectNumber: 12 and 1 are not perfect", () => {
  assert.equal(isPerfectNumber(12), false);
  assert.equal(isPerfectNumber(1), false);
});

test("isPerfectNumber: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isPerfectNumber: n must be a positive integer" };
  assert.throws(() => isPerfectNumber(0), expected);
  assert.throws(() => isPerfectNumber(-6), expected);
  assert.throws(() => isPerfectNumber(1.5), expected);
});
