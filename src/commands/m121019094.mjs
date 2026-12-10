// `notes m121019094 --tag T --embedding 1,2,3 [--k N]`: the K (default 3) nearest notes carrying tag T, one `#<id> <title> (<distance>)` line each.
import { parseArgs } from "node:util";
import { vectorText } from "../notes.mjs";

const badArgs = (message) => Object.assign(new Error(message), { code: "BAD_ARGS" });

const SQL = "SELECT id, title, embedding <-> $1::vector AS distance FROM notes WHERE embedding IS NOT NULL AND $2 = ANY(tags) ORDER BY distance, id LIMIT $3";

/** Notes tagged `--tag` nearest to `--embedding` (three numbers), nearest first then id; BAD_ARGS on any bad argument, before any query. */
export async function run(client, args) {
  let values;
  try {
    ({ values } = parseArgs({
      args,
      options: { tag: { type: "string" }, embedding: { type: "string" }, k: { type: "string", default: "3" } },
      allowPositionals: false,
      strict: true,
    }));
  } catch (e) {
    throw badArgs(e.message);
  }
  const { tag, embedding, k: kText } = values;
  if (!tag) throw badArgs("--tag must be a non-empty string");
  const parts = (embedding ?? "").split(",");
  if (parts.length !== 3 || !parts.every((p) => /^-?\d+(\.\d+)?$/.test(p) && Math.abs(Number(p)) <= 3.4e38)) {
    throw badArgs(`--embedding must be three comma-separated numbers within 3.4e38, got "${embedding ?? ""}"`);
  }
  const k = Number(kText);
  if (!/^\d+$/.test(kText) || k < 1 || k > 2147483647) throw badArgs(`--k must be a whole number from 1 to 2147483647, got "${kText}"`);
  const { rows } = await client.query(SQL, [vectorText(parts.map(Number)), tag, k]);
  return rows.map((row) => `#${row.id} ${row.title} (${Number(row.distance).toFixed(3)})`).join("\n");
}
