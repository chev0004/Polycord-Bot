import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, stat } from "node:fs/promises";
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
const { cardKey, keepCards, readCard, writeCard } = await import(
  "../dist/profile/cache.js"
);
const { drawAhead } = await import("../dist/listeners/profile/predraw.js");
const { saveSwitches, switches } = await import("../dist/profile/switches.js");

globalThis.fetch = async () => new Response(null, { status: 200 });

const interaction = () => {
  const calls = [];
  return {
    calls,
    createdTimestamp: Date.now(),
    attachmentSizeLimit: 10_000_000,
    user: { id: "3", displayAvatarURL: () => "https://cdn.test/a.png" },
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
  switches.cache = false;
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

test("a card from an earlier minute is sent back to have its clock redrawn", async (t) => {
  switches.cache = true;
  const clock = { minute: 0, time: "00:00" };
  const render = t.mock.method(cardRenderer, "render", async () => ({
    extension: "webp",
    bytes: new Uint8Array(10),
    layout: "rank",
    targets: 1,
    avatar: "loaded",
    clock,
    queue: 0,
    phases: {},
  }));
  const someone = async () => ({
    card: lookup({ displayName: "Clocked" }),
    wait: 1,
    sql: 2,
  });
  await replyWithCard(interaction(), someone);
  await settle();
  await replyWithCard(interaction(), someone);
  await settle();
  const [first, second] = render.mock.calls;
  assert.equal(first.arguments[3], undefined);
  assert.deepEqual(second.arguments[3].clock, clock);
  assert.equal(second.arguments[3].bytes.byteLength, 10);
  assert.deepEqual(
    (await rows()).slice(-2).map((row) => row.cache),
    ["miss", "stamped"],
  );
  switches.cache = false;
});

test("the key outlives the minute but not a lapsed subscription", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 1) });
  const profile = lookup({ premiumGrantedUntil: "2026-01-01T01:00:00Z" });
  const key = () => cardKey(profile, "https://cdn.test/a.png");
  const first = key();
  t.mock.timers.tick(60_000);
  assert.equal(key(), first);
  t.mock.timers.tick(60 * 60_000);
  assert.notEqual(key(), first);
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
  await writeCard("old", { ...card(1), key: "a" });
  await new Promise((resolve) => setTimeout(resolve, 20));
  await writeCard("new", { ...card(2), key: "b" });
  assert.equal(await readCard("old", "a"), null);
  assert.equal((await readCard("new", "b")).bytes[0], 2);
});

const drawn = async () => ({
  extension: "webp",
  bytes: new Uint8Array(10),
  layout: "rank",
  targets: 1,
  avatar: "loaded",
  queue: 0,
  phases: {},
});
const client = {
  users: {
    fetch: async () => ({ displayAvatarURL: () => "https://cdn.test/a.png" }),
  },
};
const daysSinceUse = async (userId) =>
  (Date.now() - (await stat(join(folder, "cards", userId))).mtimeMs) /
  86_400_000;

test("a card drawn ahead is sent without rendering again", async (t) => {
  switches.cache = true;
  t.mock.getter(cardRenderer, "idle", () => true);
  const render = t.mock.method(cardRenderer, "render", drawn);
  assert.equal(await drawAhead(client, "3", found), true);
  assert.equal(await drawAhead(client, "3", found), false);
  assert.equal(Math.round(await daysSinceUse("3")), 30);
  await replyWithCard(interaction(), found);
  assert.equal(render.mock.callCount(), 1);
  assert.equal((await rows()).at(-1).cache, "hit");
  switches.cache = false;
});

test("a redraw replaces the member's card and keeps when it was used", async (t) => {
  switches.cache = true;
  t.mock.getter(cardRenderer, "idle", () => true);
  t.mock.method(cardRenderer, "render", drawn);
  const changed = async () => ({
    card: lookup({ displayName: "Edited" }),
    wait: 1,
    sql: 2,
  });
  assert.equal(await drawAhead(client, "3", changed), true);
  assert.ok((await daysSinceUse("3")) < 1);
  assert.deepEqual(
    (await readdir(process.env.PROFILE_CACHE_DIR)).filter((n) => n === "3"),
    ["3"],
  );
  switches.cache = false;
});

test("cards of members who are no longer public are removed", async () => {
  const card = {
    key: "a",
    extension: "png",
    layout: "rank",
    targets: 1,
    bytes: new Uint8Array(10),
  };
  await writeCard("5", card);
  await writeCard("6", card);
  await keepCards(["5"]);
  assert.deepEqual(await readdir(process.env.PROFILE_CACHE_DIR), ["5"]);
});

test("a member without a public card is not drawn", async (t) => {
  const render = t.mock.method(cardRenderer, "render", drawn);
  const hidden = async () => ({ card: null, wait: 1, sql: 2 });
  assert.equal(await drawAhead(client, "4", hidden), false);
  assert.equal(render.mock.callCount(), 0);
});

test("the cache and frame rate choices outlive a restart", async () => {
  switches.cache = false;
  switches.fps = 60;
  await saveSwitches();
  const { switches: restarted } = await import(
    "../dist/profile/switches.js?restarted"
  );
  assert.deepEqual([restarted.cache, restarted.fps], [false, 60]);
});
