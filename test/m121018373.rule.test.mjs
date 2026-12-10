import { test } from "node:test";
import assert from "node:assert/strict";
import { code, check } from "../src/rules/m121018373.mjs";

test("code is M121018373", () => {
  assert.equal(code, "M121018373");
});

test("refuses the word", () => {
  assert.equal(check({ title: "about m121018373 today" }), "title contains m121018373");
});

test("refuses the word in another case", () => {
  assert.equal(check({ title: "M121018373" }), "title contains m121018373");
});

test("passes a longer word containing it, or the word with punctuation", () => {
  assert.equal(check({ title: "xm121018373y" }), null);
  assert.equal(check({ title: "see m121018373." }), null);
});

test("passes a missing title", () => {
  assert.equal(check({}), null);
  assert.equal(check({ title: null }), null);
});
