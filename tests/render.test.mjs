import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import { lookup } from "./support.mjs";

const { render } = await import("../dist/profile/render.js");
const { loadAvatar } = await import("../dist/profile/avatar.js");
const { restamp } = await import("../dist/profile/stamp.js");

const fetches = [];
globalThis.fetch = async (url) => {
  fetches.push(String(url));
  throw new Error("network is not available in this test");
};

test("a single target draws a PNG at the card size without any request", async () => {
  const card = await render(lookup());
  assert.equal(card.extension, "png");
  assert.equal(card.avatar, "missing");
  const meta = await sharp(card.bytes).metadata();
  assert.deepEqual([meta.format, meta.width, meta.height], ["png", 934, 320]);
  assert.deepEqual(fetches, []);
});

test("several targets draw a looping WebP with 25 fps transitions", async () => {
  const card = await render(
    lookup({
      targetLanguages: [
        { language: "es", level: "intermediate" },
        { language: "ja", level: "beginner" },
      ],
    }),
  );
  assert.equal(card.extension, "webp");
  const meta = await sharp(card.bytes, { pages: -1 }).metadata();
  assert.equal(meta.format, "webp");
  assert.equal(meta.width, 934);
  assert.equal(meta.pageHeight, 320);
  assert.equal(meta.loop, 0);
  assert.ok(meta.pages > 20);
  assert.ok(meta.delay.every((delay) => delay > 0 && delay % 40 === 0));
  assert.equal(meta.delay.reduce((a, b) => a + b), 5600);
  const first = await sharp(card.bytes, { page: 0 }).raw().toBuffer();
  const later = await sharp(card.bytes, { page: Math.floor(meta.pages / 2) })
    .raw()
    .toBuffer();
  assert.ok(!first.equals(later));
});

test("Now Playing spins even with a single target at 25 fps", async () => {
  const card = await render(
    lookup({ discordSupporterRole: true, discordCard: "now-playing" }),
  );
  const meta = await sharp(card.bytes, { animated: true }).metadata();
  assert.equal(card.extension, "webp");
  assert.equal(meta.format, "webp");
  assert.equal(meta.pages, 200);
  assert.equal(meta.loop, 0);
  assert.ok(meta.delay.every((delay) => delay === 40));
  const record = (page) =>
    sharp(card.bytes, { page })
      .extract({ left: 162, top: 100, width: 120, height: 120 })
      .raw()
      .toBuffer();
  const [first, quarterTurn] = await Promise.all([record(0), record(50)]);
  assert.ok(!first.equals(quarterTurn));
});

test("a free profile keeps the free entitlement limits", async () => {
  const card = await render(
    lookup({
      tags: ["a", "b", "c", "d", "e", "f", "g", "h"],
      targetLanguages: ["es", "ja", "fr", "de"].map((language) => ({
        language,
        level: "beginner",
      })),
    }),
  );
  assert.equal(card.targets, 2);
});

test("avatars load only from the Discord CDN", async () => {
  assert.equal(await loadAvatar(["https://staging.example.test/a.png"]), null);
  assert.equal(await loadAvatar(["http://cdn.discordapp.com/a.png"]), null);
  assert.equal(await loadAvatar([undefined]), null);
  assert.deepEqual(fetches, []);
});

test("a failing avatar falls back to initials and reports it", async () => {
  const card = await render(
    lookup({ avatarUrl: "https://cdn.discordapp.com/avatars/1/a.png" }),
  );
  assert.equal(card.avatar, "timeout");
  assert.equal(card.extension, "png");
  assert.deepEqual(fetches, ["https://cdn.discordapp.com/avatars/1/a.png"]);
});

test("a photo avatar is drawn above the record grooves", async () => {
  const red = await sharp({
    create: { width: 512, height: 512, channels: 3, background: "#dc1e1e" },
  })
    .png()
    .toBuffer();
  const previous = globalThis.fetch;
  globalThis.fetch = async () => new Response(red);
  try {
    const card = await render(
      lookup({
        discordSupporterRole: true,
        discordCard: "now-playing",
        avatarUrl: "https://cdn.discordapp.com/avatars/1/a.png",
        targetLanguages: [
          { language: "es", level: "intermediate" },
          { language: "ja", level: "beginner" },
        ],
      }),
    );
    assert.equal(card.avatar, "loaded");
    const { data, info } = await sharp(card.bytes, { page: 0 })
      .raw()
      .toBuffer({ resolveWithObject: true });
    for (const [dx, dy] of [
      [0, 0],
      [40, 0],
      [-40, 10],
      [0, 45],
      [20, -48],
      [-30, -30],
    ])
      assert.ok(
        data[((160 + dy) * info.width + 222 + dx) * info.channels] > 150,
      );
  } finally {
    globalThis.fetch = previous;
  }
});

test("a saved card with the clock redrawn matches a fresh one", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 0, 1, 16, 0) });
  const decoded = (card) =>
    sharp(card.bytes, { animated: true }).ensureAlpha().raw().toBuffer();
  for (const targets of [["es"], ["es", "ja"]]) {
    const profile = lookup({
      targetLanguages: targets.map((language) => ({
        language,
        level: "beginner",
      })),
    });
    const saved = await render(profile);
    t.mock.timers.tick(467 * 60_000);
    const stamped = await restamp(profile, saved);
    const fresh = await render(profile);
    assert.notEqual(stamped.clock.time, saved.clock.time);
    assert.equal(stamped.clock.time, fresh.clock.time);
    assert.ok((await decoded(stamped)).equals(await decoded(fresh)));
    assert.ok(!(await decoded(saved)).equals(await decoded(fresh)));
  }
});
