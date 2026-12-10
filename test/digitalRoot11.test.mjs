import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot11 } from "../src/digitalRoot11.mjs";

test("digitalRoot11 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot11(0), 0);
  assert.equal(digitalRoot11(9), 9);
  assert.equal(digitalRoot11(38), 2);
  assert.equal(digitalRoot11(-493193), 2);
});

test("digitalRoot11 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot11(1.5), RangeError);
});
