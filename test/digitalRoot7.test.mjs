import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot7 } from "../src/digitalRoot7.mjs";

test("digitalRoot7 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot7(0), 0);
  assert.equal(digitalRoot7(9), 9);
  assert.equal(digitalRoot7(38), 2);
  assert.equal(digitalRoot7(-493193), 2);
});

test("digitalRoot7 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot7(1.5), RangeError);
});
