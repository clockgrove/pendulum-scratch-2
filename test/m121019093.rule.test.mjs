import assert from "node:assert/strict";
import { test } from "node:test";
import { check, code } from "../src/rules/m121019093.mjs";

const reason = "title contains m121019093";

test("m121019093: a title with the word breaks it, anything else passes", () => {
  assert.equal(code, "M121019093");
  assert.equal(check({ title: "m121019093" }), reason);
  assert.equal(check({ title: "a m121019093 b" }), reason);
  assert.equal(check({ title: "My M121019093 note" }), reason);
  assert.equal(check({ title: "xm121019093" }), null);
  assert.equal(check({ title: "m121019093x" }), null);
  assert.equal(check({ title: "xm121019093y" }), null);
  assert.equal(check({ title: "m121019093." }), null);
  assert.equal(check({}), null);
  assert.equal(check({ title: 42 }), null);
});
