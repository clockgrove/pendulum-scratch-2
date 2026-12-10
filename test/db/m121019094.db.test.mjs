import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121019094.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

const Q = ["--tag", "T", "--embedding", "0,0,0"];

async function seed(client) {
  await add(client, { title: "untagged", tags: ["other"], embedding: [0, 0, 1] });
  await add(client, { title: "near", tags: ["T"], embedding: [0, 0, 2] });
  await add(client, { title: "mid", tags: ["T"], embedding: [0, 3, 4] });
  await add(client, { title: "far", tags: ["T"], embedding: [0, 0, 10] });
}

test("notes m121019094: tagged notes nearest first, an untagged nearer note is excluded", async (t) => {
  const client = await freshSchema(t);
  await seed(client);
  assert.equal(await run(client, Q), "#2 near (2.000)\n#3 mid (5.000)\n#4 far (10.000)");
});

test("notes m121019094: --k caps the rows", async (t) => {
  const client = await freshSchema(t);
  await seed(client);
  assert.equal(await run(client, [...Q, "--k", "1"]), "#2 near (2.000)");
  assert.equal(await run(client, [...Q, "--k", "2"]), "#2 near (2.000)\n#3 mid (5.000)");
});

test("notes m121019094: default k is 3", async (t) => {
  const client = await freshSchema(t);
  await seed(client);
  await add(client, { title: "farther", tags: ["T"], embedding: [0, 0, 20] });
  assert.equal(await run(client, Q), "#2 near (2.000)\n#3 mid (5.000)\n#4 far (10.000)");
});

test("notes m121019094: equal distances break ties by id", async (t) => {
  const client = await freshSchema(t);
  await add(client, { title: "a", tags: ["T"], embedding: [0, 0, 2] });
  await add(client, { title: "b", tags: ["T"], embedding: [0, 2, 0] });
  assert.equal(await run(client, Q), "#1 a (2.000)\n#2 b (2.000)");
});

test("notes m121019094: a tagged note without an embedding is excluded", async (t) => {
  const client = await freshSchema(t);
  await add(client, { title: "bare", tags: ["T"] });
  await add(client, { title: "vec", tags: ["T"], embedding: [0, 0, 2] });
  assert.equal(await run(client, Q), "#2 vec (2.000)");
});

test("notes m121019094: no matching note gives an empty string", async (t) => {
  const client = await freshSchema(t);
  assert.equal(await run(client, Q), "");
  await add(client, { title: "untagged", tags: ["other"], embedding: [0, 0, 1] });
  assert.equal(await run(client, Q), "");
});

test("notes m121019094: a leading-minus embedding written --embedding=-1,2,3 is accepted", async (t) => {
  const client = await freshSchema(t);
  await add(client, { title: "untagged", tags: ["other"], embedding: [-1, 2, 3] });
  await add(client, { title: "neg", tags: ["T"], embedding: [-1, 2, 5] });
  assert.equal(await run(client, ["--tag", "T", "--embedding=-1,2,3"]), "#2 neg (2.000)");
});
