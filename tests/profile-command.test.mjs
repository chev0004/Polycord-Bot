import assert from "node:assert/strict";
import { after, test } from "node:test";
import { environment } from "./support.mjs";

environment();
process.env.CARD_DATABASE_URL = "postgresql://127.0.0.1:1/unused";
const { default: profile } = await import(
  "../dist/commands/slash/profile/index.js"
);

const requests = [];
const searches = [];
globalThis.fetch = async (url) => {
  const { pathname, search } = new URL(String(url));
  requests.push(pathname);
  searches.push(search);
  if (pathname !== "/api/bot/profile-card")
    return new Response(new Uint8Array(32));
  await new Promise((resolve) => setTimeout(resolve, 150));
  return Response.json({
    profilePath: "/en/u/profile-visible",
    cardPath: "/card/profile-visible.png",
  });
};

const interaction = (age) => {
  const calls = [];
  const call = {
    calls,
    deferred: false,
    createdTimestamp: Date.now() - age,
    attachmentSizeLimit: 10_000_000,
    user: { id: "222", displayAvatarURL: () => undefined },
    options: { getUser: () => null },
    reply: async (body) => {
      calls.push(["reply", body]);
    },
    deferReply: async () => {
      calls.push(["defer"]);
      call.deferred = true;
    },
    editReply: async (body) => {
      calls.push(["edit", body]);
    },
  };
  return call;
};

test("a failed fast lookup is answered with the website card", async () => {
  const call = interaction(0);
  await profile.execute(call);
  assert.deepEqual(
    call.calls.map(([name]) => name),
    ["reply"],
  );
  assert.equal(call.calls[0][1].files[0].name, "polycord-card.png");
  assert.deepEqual(requests, [
    "/api/bot/profile-card",
    "/card/profile-visible.png",
  ]);
});

test("an interaction the fast path already deferred is not deferred again", async () => {
  const call = interaction(2600);
  await profile.execute(call);
  assert.deepEqual(
    call.calls.map(([name]) => name),
    ["defer", "edit"],
  );
});

test("the website lookup sends the caller for other and own profiles", async () => {
  searches.length = 0;
  const other = interaction(0);
  other.options.getUser = () => ({ id: "333" });
  await profile.execute(other);
  const own = interaction(0);
  await profile.execute(own);
  assert.deepEqual(searches.filter(Boolean), [
    "?discordUserId=333&viewerDiscordUserId=222",
    "?discordUserId=222&viewerDiscordUserId=222",
  ]);
});

after(() => {
  setTimeout(() => process.exit(0), 200).unref();
});
