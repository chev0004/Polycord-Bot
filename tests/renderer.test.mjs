import assert from "node:assert/strict";
import { after, test } from "node:test";
import { lookup } from "./support.mjs";

const { CardRenderer } = await import("../dist/profile/renderer.js");
const stub = new URL("./stubWorker.mjs", import.meta.url);

const eventually = async (attempt) => {
  for (let tries = 0; tries < 40; tries++) {
    try {
      return await attempt();
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  return attempt();
};

test("cards are refused until the worker has finished warming", async () => {
  const renderer = new CardRenderer(stub, 5000);
  const warming = renderer.start();
  await assert.rejects(renderer.render(lookup()), /warming/);
  await warming;
  const card = await renderer.render(lookup());
  assert.equal(card.extension, "png");
});

test("a slow card is replaced by a fresh worker that serves the next card", async () => {
  const renderer = new CardRenderer(stub, 400);
  await renderer.start();
  const before = (await renderer.render(lookup())).threadId;

  const slow = renderer.render(
    lookup({ displayName: "slow", discordCard: "split" }),
  );
  const queued = renderer.render(lookup());
  await assert.rejects(slow, /timed out after 400 ms \(split, 1 targets\)/);
  await assert.rejects(queued, /timed out/);
  await assert.rejects(renderer.render(lookup()), /warming/);

  const after = await eventually(() => renderer.render(lookup()));
  assert.notEqual(after.threadId, before);
});

after(() => {
  setTimeout(() => process.exit(0), 200).unref();
});
