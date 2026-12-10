// `notes m121019091 [--limit N]`: the newest N note titles (default 5) joined by " | ", newest first.
import { parseArgs } from "node:util";
import { list } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

/** The newest `--limit` titles joined by " | "; BAD_ARGS unless `--limit` appears at most once, as a whole number 1..2147483647, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({ args, options: { limit: { type: "string", multiple: true, default: ["5"] } }, allowPositionals: false }));
  } catch (e) {
    throw badArgs(e.message);
  }
  if (values.limit.length !== 1) throw badArgs("--limit may be given at most once");
  const [limit] = values.limit;
  const n = Number(limit);
  if (!/^\d+$/.test(limit) || n < 1 || n > 2147483647) throw badArgs(`--limit must be a whole number from 1 to 2147483647, got "${limit}"`);
  return (await list(client)).slice(0, n).map((row) => row.title).join(" | ");
}
