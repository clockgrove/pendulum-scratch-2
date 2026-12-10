import assert from "node:assert/strict";
import { test } from "node:test";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("add() refuses a title containing the word m121019093 and stores nothing", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(add(client, { title: "about M121019093 today" }), {
    code: "M121019093",
    message: "title contains m121019093",
  });
  assert.deepEqual(await list(client), []);
});

test("add() accepts a title where m121019093 is not a whole word", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "m121019093. and xm121019093" });
  assert.deepEqual(await list(client), [{ id: a.id, title: "m121019093. and xm121019093", tags: [] }]);
});
