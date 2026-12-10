// `notes bump-m121019092 <id>`: adds one to a note's m121019092_count.

const ID = /^-?\d+$/;
const INT4_MIN = -2147483648n;
const INT4_MAX = 2147483647n;

/**
 * `#<id> m121019092_count=<new value>`, or `no note #<id>`, `<id>` being args[0] as given; arguments after it are ignored.
 * BAD_ID unless args[0] is plain decimal digits with an optional leading minus, before any query. An id outside int4
 * cannot name a note, so it is `no note` without a query.
 */
export async function run(client, args) {
  const raw = args[0];
  if (typeof raw !== "string" || !ID.test(raw)) throw Object.assign(new Error(`not a note id: ${raw}`), { code: "BAD_ID" });
  const id = BigInt(raw);
  if (id < INT4_MIN || id > INT4_MAX) return `no note #${raw}`;
  const { rows } = await client.query("UPDATE notes SET m121019092_count = m121019092_count + 1 WHERE id = $1 RETURNING m121019092_count", [Number(id)]);
  return rows.length ? `#${raw} m121019092_count=${rows[0].m121019092_count}` : `no note #${raw}`;
}
