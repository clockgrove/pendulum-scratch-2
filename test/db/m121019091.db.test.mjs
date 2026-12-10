import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121019091.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes m121019091: an empty store gives an empty string", async (t) => {
  const client = await freshSchema(t);
  assert.equal(await run(client, []), "");
});

test("notes m121019091: newest titles first, capped by --limit", async (t) => {
  const client = await freshSchema(t);
  for (const title of ["first", "second", "third"]) await add(client, { title });
  assert.equal(await run(client, []), "third | second | first");
  assert.equal(await run(client, ["--limit", "2"]), "third | second");
  assert.equal(await run(client, ["--limit", "2147483647"]), "third | second | first");
});
