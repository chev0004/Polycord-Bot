import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { environment, lookup } from "./support.mjs";

environment();
delete process.env.TEST_GUILD_ID;
const folder = await mkdtemp(join(tmpdir(), "card-timing-"));
process.env.PROFILE_TIMING_LOG = join(folder, "timing.jsonl");
const { replyWithCard } = await import("../dist/profile/reply.js");
const { cardRenderer } = await import("../dist/profile/renderer.js");
const { switches } = await import("../dist/profile/switches.js");
switches.cache = false;

const requests = [];
globalThis.fetch = async (url) => {
  requests.push(String(url));
  return new Response(null, { status: 200 });
};

before(() => cardRenderer.start(), { timeout: 120000 });

const interaction = ({ age = 0, selected = null } = {}) => {
  const calls = [];
  const note = (name) => async (body) => {
    calls.push([name, body]);
  };
  return {
    calls,
    createdTimestamp: Date.now() - age,
    attachmentSizeLimit: 10_000_000,
    user: { id: "222", displayAvatarURL: () => undefined },
    options: { getUser: () => selected },
    reply: note("reply"),
    deferReply: note("defer"),
    editReply: note("edit"),
    deleteReply: note("delete"),
    followUp: note("followUp"),
  };
};

const found = (card) => async () => ({ card, wait: 1, sql: 2 });

test("a visible profile is posted once with its attachment and a link button", async () => {
  const call = interaction();
  assert.equal(await replyWithCard(call, found(lookup())), true);
  assert.deepEqual(
    call.calls.map(([name]) => name),
    ["reply"],
  );
  const [, message] = call.calls[0];
  assert.equal(message.files.length, 1);
  assert.equal(message.files[0].name, "polycord-card.png");
  assert.deepEqual(message.allowedMentions, { parse: [] });
  assert.equal(message.flags, undefined);
  const [button] = message.components[0].toJSON().components;
  assert.equal(button.url, "https://staging.example.test/en/u/profile-visible");
  assert.deepEqual(requests, [
    "https://staging.example.test/api/bot/profile-card?discordUserId=222&viewerDiscordUserId=222",
  ]);
});

test("only the owner gets the timings, and only while trace is on", async () => {
  const run = async (id) => {
    const call = interaction();
    call.user.id = id;
    call.fetchReply = async () => ({ createdTimestamp: Date.now() });
    await replyWithCard(call, found(lookup()));
    return call.calls.filter(([name]) => name === "followUp");
  };
  assert.deepEqual(await run("222"), []);
  const [[, report]] = await run("3");
  assert.equal(report.flags, 64);
  assert.match(report.content, /^\*\*\/profile timings\*\* \(total ≈/);
  assert.match(report.content, /Posted directly/);
  switches.trace = false;
  assert.deepEqual(await run("3"), []);
  switches.trace = true;
});

test("a fresh WebP replies directly and a late upload defers once", async (t) => {
  t.mock.method(cardRenderer, "render", async () => ({
    extension: "webp",
    bytes: new Uint8Array(2_300_000),
    phases: {},
  }));
  const fresh = interaction({ age: 900 });
  await replyWithCard(fresh, found(lookup()));
  assert.deepEqual(
    fresh.calls.map(([name]) => name),
    ["reply"],
  );
  assert.equal(fresh.calls[0][1].files[0].name, "polycord-card.webp");

  const late = interaction({ age: 1550 });
  await replyWithCard(late, found(lookup()));
  assert.deepEqual(
    late.calls.map(([name]) => name),
    ["defer", "edit"],
  );
});

test("an older interaction is deferred and edited exactly once", async () => {
  const call = interaction({ age: 2600 });
  await replyWithCard(call, async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return found(lookup())(id);
  });
  assert.deepEqual(
    call.calls.map(([name]) => name),
    ["defer", "edit"],
  );
});

test("fast lookups report the caller for other and own profiles", async () => {
  requests.length = 0;
  await replyWithCard(
    interaction({ selected: { id: "333", displayAvatarURL: () => undefined } }),
    found(lookup()),
  );
  await replyWithCard(interaction(), found(lookup()));
  assert.deepEqual(requests, [
    "https://staging.example.test/api/bot/profile-card?discordUserId=333&viewerDiscordUserId=222",
    "https://staging.example.test/api/bot/profile-card?discordUserId=222&viewerDiscordUserId=222",
  ]);
  requests.length = 0;
});

test("a missing profile is answered privately without a card", async () => {
  const call = interaction({ selected: { id: "333" } });
  await replyWithCard(call, async () => ({ card: null, wait: 1, sql: 1 }));
  assert.deepEqual(requests, []);
  const [[name, message]] = call.calls;
  assert.equal(name, "reply");
  assert.equal(message.files, undefined);
  assert.equal(message.flags, 64);
  assert.match(JSON.stringify(message.embeds), /doesn't have a public/);
});

test("a database failure is handed back with nothing sent", async () => {
  const call = interaction();
  const handled = await replyWithCard(call, async () => {
    throw new Error("connection refused");
  });
  assert.equal(handled, false);
  assert.deepEqual(call.calls, []);
});

test("a render failure is handed back after the deferral has settled", async (t) => {
  t.mock.method(cardRenderer, "render", async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
    throw new Error("Card render timed out");
  });
  const call = interaction({ age: 2600 });
  const handled = await replyWithCard(call, found(lookup()));
  assert.equal(handled, false);
  assert.deepEqual(
    call.calls.map(([name]) => name),
    ["defer"],
  );
});

after(async () => {
  const lines = (await readFile(process.env.PROFILE_TIMING_LOG, "utf8"))
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  assert.ok(lines.length >= 4);
  const text = JSON.stringify(lines);
  for (const secret of ["111", "222", "333", "profile-visible", "alex"])
    assert.ok(!text.includes(`${secret}"`), secret);
  assert.ok(
    lines.some((line) => line.outcome === "sent" && line.mode === "direct"),
  );
  process.exit(0);
});
