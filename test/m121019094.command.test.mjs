import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019094.mjs";

// No database: each case throws before any query, so the client is null.
test("notes m121019094: BAD_ARGS for a missing --tag", async () => {
  await assert.rejects(run(null, ["--embedding", "1,2,3"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for a missing --embedding", async () => {
  await assert.rejects(run(null, ["--tag", "a"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for an embedding with two parts", async () => {
  await assert.rejects(run(null, ["--tag", "a", "--embedding", "1,2"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for a leading-minus embedding as a separate argument", async () => {
  await assert.rejects(run(null, ["--tag", "a", "--embedding", "-1,2,3"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for an embedding number above 3.4e38", async () => {
  await assert.rejects(run(null, ["--tag", "a", "--embedding", "1,2,350000000000000000000000000000000000000"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for --k 0", async () => {
  await assert.rejects(run(null, ["--tag", "a", "--embedding", "1,2,3", "--k", "0"]), { code: "BAD_ARGS" });
});

test("notes m121019094: BAD_ARGS for other malformed arguments", async () => {
  const ok = ["--tag", "a", "--embedding", "1,2,3"];
  for (const args of [
    ["--tag=", "--embedding", "1,2,3"],
    [...ok, "--k", "1.5"],
    [...ok, "--k", "2147483648"],
    ["--tag", "a", "--embedding", "1,2,3,4"],
    ["--tag", "a", "--embedding", "1e3,2,3"],
    [...ok, "--near"],
    [...ok, "5"],
    [...ok, "--k"],
  ]) {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" }, JSON.stringify(args));
  }
});

test("notes m121019094: a leading-minus embedding written --embedding=-1,2,3 reaches the query", async () => {
  const calls = [];
  const client = { query: async (sql, params) => (calls.push(params), { rows: [{ id: 7, title: "neg", distance: 1 }] }) };
  assert.equal(await run(client, ["--tag", "T", "--embedding=-1,2,3", "--k", "2"]), "#7 neg (1.000)");
  assert.deepEqual(calls, [["[-1,2,3]", "T", 2]]);
});
