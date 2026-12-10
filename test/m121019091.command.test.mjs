import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121019091.mjs";

// No database: each case throws before any query, so the client is null.
test("notes m121019091: BAD_ARGS for --limit 0", async () => {
  await assert.rejects(run(null, ["--limit", "0"]), { code: "BAD_ARGS" });
});

test("notes m121019091: BAD_ARGS for --limit 1e1", async () => {
  await assert.rejects(run(null, ["--limit", "1e1"]), { code: "BAD_ARGS" });
});

test("notes m121019091: BAD_ARGS for an unknown option", async () => {
  await assert.rejects(run(null, ["--near"]), { code: "BAD_ARGS" });
});

test("notes m121019091: BAD_ARGS for other malformed limits and positionals", async () => {
  for (const args of [["--limit", "+5"], ["--limit", "5.0"], ["--limit", " 5"], ["--limit", "2147483648"], ["--limit"], ["5"]]) {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" }, JSON.stringify(args));
  }
});

test("notes m121019091: BAD_ARGS for a repeated --limit", async () => {
  for (const args of [["--limit", "0", "--limit", "1"], ["--limit", "2", "--limit", "2"]]) {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" }, JSON.stringify(args));
  }
});
