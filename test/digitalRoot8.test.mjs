import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot8 } from "../src/digitalRoot8.mjs";

test("digitalRoot8 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot8(0), 0);
  assert.equal(digitalRoot8(9), 9);
  assert.equal(digitalRoot8(38), 2);
  assert.equal(digitalRoot8(-493193), 2);
});

test("digitalRoot8 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot8(1.5), RangeError);
});
