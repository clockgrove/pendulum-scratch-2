import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot12 } from "../src/digitalRoot12.mjs";

test("digitalRoot12 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot12(0), 0);
  assert.equal(digitalRoot12(9), 9);
  assert.equal(digitalRoot12(38), 2);
  assert.equal(digitalRoot12(-493193), 2);
});

test("digitalRoot12 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot12(1.5), RangeError);
});
