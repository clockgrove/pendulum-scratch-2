import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot9 } from "../src/digitalRoot9.mjs";

test("digitalRoot9 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot9(0), 0);
  assert.equal(digitalRoot9(9), 9);
  assert.equal(digitalRoot9(38), 2);
  assert.equal(digitalRoot9(-493193), 2);
});

test("digitalRoot9 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot9(1.5), RangeError);
});
