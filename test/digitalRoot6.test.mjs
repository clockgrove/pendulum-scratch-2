import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot6 } from "../src/digitalRoot6.mjs";

test("digitalRoot6 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot6(0), 0);
  assert.equal(digitalRoot6(9), 9);
  assert.equal(digitalRoot6(38), 2);
  assert.equal(digitalRoot6(-493193), 2);
});

test("digitalRoot6 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot6(1.5), RangeError);
});
