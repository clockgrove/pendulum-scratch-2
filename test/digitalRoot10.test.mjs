import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot10 } from "../src/digitalRoot10.mjs";

test("digitalRoot10 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot10(0), 0);
  assert.equal(digitalRoot10(9), 9);
  assert.equal(digitalRoot10(38), 2);
  assert.equal(digitalRoot10(-493193), 2);
});

test("digitalRoot10 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot10(1.5), RangeError);
});
