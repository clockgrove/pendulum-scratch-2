import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/bump-m121019092.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("bump-m121019092 counts from 0, says no note for an unknown or out-of-int4 id, and throws BAD_ID", async (t) => {
  const client = await freshSchema(t);
  const { id } = await add(client, { title: "counted" });
  const count = async () => (await client.query("SELECT m121019092_count FROM notes WHERE id = $1", [id])).rows[0].m121019092_count;
  assert.equal(await count(), 0);
  assert.equal(await run(client, [String(id)]), `#${id} m121019092_count=1`);
  assert.equal(await run(client, [String(id)]), `#${id} m121019092_count=2`);
  assert.equal(await count(), 2);
  assert.equal(await run(client, [String(id + 1000)]), `no note #${id + 1000}`);
  assert.equal(await run(client, ["2147483648"]), "no note #2147483648");
  await assert.rejects(run(client, []), { code: "BAD_ID" });
  await assert.rejects(run(client, ["1e2"]), { code: "BAD_ID" });
  assert.equal(await count(), 2);
});
