// Run against the development API using the workspace's tsx runner.
// Uses a post slug that does not exist on the site; all test rows are removed.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { db, pool, postReactionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const url = "http://127.0.0.1:8080/api/reactions";
const postSlug = "integration-test-post";
const [anna, bo] = [randomUUID(), randomUUID()];

const send = (body: object) => fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ postSlug, smileyId: "toy-bee", visitorId: anna, active: true, ...body }),
});
const totals = async (res: Response) =>
  (await res.json() as { postSlug: string; smileyId: string; count: number }[])
    .filter((reaction) => reaction.postSlug === postSlug)
    .map(({ smileyId, count }) => [smileyId, count]);

try {
  assert.deepEqual(await totals(await send({})), [["toy-bee", 1]]);
  assert.deepEqual(await totals(await send({})), [["toy-bee", 1]], "One browser counts once per smiley");
  assert.deepEqual(await totals(await send({ visitorId: bo })), [["toy-bee", 2]]);
  assert.deepEqual(await totals(await send({ smileyId: "gloss-angry" })), [["toy-bee", 2], ["gloss-angry", 1]]);
  assert.deepEqual(await totals(await send({ active: false })), [["toy-bee", 1], ["gloss-angry", 1]], "Removing only takes away your own");
  assert.deepEqual(await totals(await fetch(url)), [["toy-bee", 1], ["gloss-angry", 1]]);
  for (const bad of [{ smileyId: "not-a-smiley" }, { postSlug: "<b>" }, { visitorId: "me" }]) {
    assert.equal((await send(bad)).status, 400);
  }
  console.log("reactions ok");
} finally {
  await db.delete(postReactionsTable).where(eq(postReactionsTable.postSlug, postSlug));
  await pool.end();
}
