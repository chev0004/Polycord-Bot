import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { environment, lookup } from "./support.mjs";

environment();
const folder = await mkdtemp(join(tmpdir(), "card-cache-"));
process.env.PROFILE_CACHE_DIR = join(folder, "cards");
process.env.PROFILE_CACHE_BYTES = "1000";
process.env.PROFILE_TIMING_LOG = join(folder, "timing.jsonl");
const { replyWithCard } = await import("../dist/profile/reply.js");
const { cardRenderer } = await import("../dist/profile/renderer.js");
const { cardKey, readCard, writeCard } = await import(
  "../dist/profile/cache.js"
);
const { switches } = await import("../dist/profile/switches.js");

globalThis.fetch = async () => new Response(null, { status: 200 });

const interaction = () => {
  const calls = [];
  return {
    calls,
    createdTimestamp: Date.now(),
    attachmentSizeLimit: 10_000_000,
    user: { id: "222", displayAvatarURL: () => "https://cdn.test/a.png" },
    options: { getUser: () => null },
    reply: async (body) => calls.push(["reply", body]),
    deferReply: async () => calls.push(["defer"]),
    editReply: async (body) => calls.push(["edit", body]),
    fetchReply: async () => ({ createdTimestamp: Date.now() }),
    followUp: async (body) => calls.push(["followUp", body]),
  };
};

const found = async () => ({ card: lookup(), wait: 1, sql: 2 });
const settle = () => new Promise((resolve) => setTimeout(resolve, 100));
const rows = async () =>
  (await readFile(process.env.PROFILE_TIMING_LOG, "utf8"))
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));

test("the cache stays out of the way while it is off", async (t) => {
  const render = t.mock.method(cardRenderer, "render", async () => ({
    extension: "webp",
    bytes: new Uint8Array(100),
    layout: "rank",
    targets: 1,
    avatar: "loaded",
    queue: 0,
    phases: {},
  }));
  await replyWithCard(interaction(), found);
  await settle();
  assert.equal(render.mock.callCount(), 1);
  assert.equal((await rows()).at(-1).cache, "off");
  await assert.rejects(readdir(process.env.PROFILE_CACHE_DIR));
});

test("a miss renders and stores, the next request is a hit without rendering", async (t) => {
  switches.cache = true;
  const render = t.mock.method(cardRenderer, "render", async () => ({
    extension: "webp",
    bytes: new Uint8Array(100).fill(7),
    layout: "rank",
    targets: 1,
    avatar: "loaded",
    queue: 0,
    phases: {},
  }));
  await replyWithCard(interaction(), found);
  await settle();
  const second = interaction();
  await replyWithCard(second, found);
  assert.equal(render.mock.callCount(), 1);
  const [, message] = second.calls[0];
  const [, report] = second.calls[1];
  assert.equal(report.flags, 64);
  assert.match(report.content, /^\*\*\/profile timings\*\* \(total ≈/);
  assert.match(report.content, /Card ready: .*already saved in the cache/);
  assert.equal(message.files[0].name, "polycord-card.webp");
  assert.deepEqual(
    (await rows()).slice(-2).map((row) => [row.cache, row.layout, row.bytes]),
    [
      ["miss", "rank", 100],
      ["hit", "rank", 100],
    ],
  );
  switches.cache = false;
});

test("a card whose avatar timed out is not stored", async (t) => {
  switches.cache = true;
  t.mock.method(cardRenderer, "render", async () => ({
    extension: "webp",
    bytes: new Uint8Array(10),
    layout: "rank",
    targets: 1,
    avatar: "timeout",
    queue: 0,
    phases: {},
  }));
  const before = (await readdir(process.env.PROFILE_CACHE_DIR)).length;
  await replyWithCard(interaction(), async () => ({
    card: lookup({ displayName: "Someone Else" }),
    wait: 1,
    sql: 2,
  }));
  await settle();
  assert.equal((await readdir(process.env.PROFILE_CACHE_DIR)).length, before);
  switches.cache = false;
});

test("a change to the profile or the avatar is a different key", () => {
  const key = cardKey(lookup(), "https://cdn.test/a.png");
  assert.equal(key, cardKey(lookup(), "https://cdn.test/a.png"));
  assert.notEqual(
    key,
    cardKey(lookup({ displayName: "New" }), "https://cdn.test/a.png"),
  );
  assert.notEqual(key, cardKey(lookup(), "https://cdn.test/b.png"));
});

test("the oldest cards are removed when the cap is passed", async () => {
  const card = (fill) => ({
    extension: "png",
    layout: "rank",
    targets: 1,
    bytes: new Uint8Array(600).fill(fill),
  });
  await writeCard("old", card(1));
  await new Promise((resolve) => setTimeout(resolve, 20));
  await writeCard("new", card(2));
  assert.equal(await readCard("old"), null);
  assert.equal((await readCard("new")).bytes[0], 2);
});
