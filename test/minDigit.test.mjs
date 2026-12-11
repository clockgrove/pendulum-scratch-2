import { test } from "node:test";
import assert from "node:assert/strict";
import { minDigit } from "../src/minDigit.mjs";

test("minDigit returns the digit itself for a single digit", () => {
  assert.equal(minDigit(0), 0);
  assert.equal(minDigit(7), 7);
});

test("minDigit returns the smallest digit", () => {
  assert.equal(minDigit(4826), 2);
});

test("minDigit ignores the sign", () => {
  assert.equal(minDigit(-395), 3);
});

test("minDigit throws a RangeError for a non-integer", () => {
  assert.throws(() => minDigit(1.5), RangeError);
});
