import {
  AttachmentBuilder,
  type ChatInputCommandInteraction,
  MessageFlags,
} from "discord.js";
import { config } from "../config/env.js";
import { Colors } from "../constants/Colors.js";
import { errorMessage } from "../utils/errorMessage.js";
import {
  polycordFetch,
  polycordLink,
  polycordNotice,
} from "../utils/polycord.js";
import { cardKey, readCard, writeCard } from "./cache.js";
import { lookupProfile } from "./lookup.js";
import { cardRenderer } from "./renderer.js";
import { switches } from "./switches.js";
import { minuteOf, startTimer } from "./timing.js";
import { record } from "./timingLog.js";

const DEFER_AFTER_MS = 2300;
const UPLOAD_BYTES_PER_MS = 3000;
const UPLOAD_FLOOR_MS = 800;

const seconds = (ms: number) => `${(ms / 1000).toFixed(2)} s`;

const notFound = (isOther: boolean) =>
  isOther
    ? polycordNotice(
        Colors.polycord,
        "No public profile",
        "That member doesn't have a public Polycord profile.",
      )
    : polycordNotice(
        Colors.polycord,
        "No public profile yet",
        "Create a Polycord profile or make yours public, then post your card with /profile.",
        ["Set up profile", "/en/profile"],
      );

const unavailable = (title: string) =>
  polycordNotice(Colors.cherry, title, "Try again in a moment.");

export const replyWithCard = async (
  interaction: ChatInputCommandInteraction,
  lookup = lookupProfile,
): Promise<boolean> => {
  const total = startTimer();
  const entryAge = Math.max(0, Date.now() - interaction.createdTimestamp);
  const target = interaction.options.getUser("user") ?? interaction.user;
  const isOther = target.id !== interaction.user.id;
  const timing: Record<string, number | string | boolean> = { entryAge };
  let owner: "open" | "deferred" = "open";
  let deferral: Promise<unknown> | undefined;
  const lines: string[] = [];
  const started = Date.now();
  let responded = 0;
  const timed = async (label: string, run: () => Promise<unknown>) => {
    const start = Date.now();
    await run();
    const end = Date.now();
    responded ||= (start + end) / 2;
    lines.push(
      `${label}: ${seconds(end - start)} (at ${seconds(start - started)})`,
    );
  };
  const report = async () => {
    const finished = Date.now();
    const reply = await interaction.fetchReply();
    const offset = reply.createdTimestamp - responded;
    await interaction.followUp({
      content: [
        `**/profile timings** (total ≈${seconds(finished + offset - interaction.createdTimestamp)} from pressing enter, ${seconds(finished - started)} in the bot)`,
        `Discord to bot: ≈${seconds(started + offset - interaction.createdTimestamp)}`,
        ...lines,
      ].join("\n"),
      flags: MessageFlags.Ephemeral,
    });
  };
  const deferTimer = setTimeout(
    () => {
      owner = "deferred";
      deferral = timed("Thinking… shown, while the card loads", () =>
        interaction.deferReply(),
      ).catch((error: unknown) => {
        console.error("Defer failed:", errorMessage(error));
      });
    },
    Math.max(0, DEFER_AFTER_MS - entryAge),
  );

  const handBack = async () => {
    clearTimeout(deferTimer);
    await deferral;
    return false;
  };

  const notice = async (body: ReturnType<typeof polycordNotice>) => {
    clearTimeout(deferTimer);
    if (owner === "open") {
      await interaction.reply({ ...body, flags: MessageFlags.Ephemeral });
      return;
    }
    await deferral;
    await interaction.deleteReply();
    await interaction.followUp({ ...body, flags: MessageFlags.Ephemeral });
  };

  try {
    const found = await lookup(target.id).catch((error: unknown) => {
      console.error("Card lookup failed:", errorMessage(error));
      return null;
    });
    if (!found) {
      timing.outcome = "lookup-failed";
      return await handBack();
    }
    timing.pool = found.wait;
    timing.sql = found.sql;
    lines.push(
      `Lookup: ${seconds(found.wait + found.sql)} (connection ${seconds(found.wait)}, query ${seconds(found.sql)})`,
    );
    if (!found.card) {
      await notice(notFound(isOther));
      timing.outcome = "not-found";
      return true;
    }

    void polycordFetch(
      `/api/bot/profile-card?discordUserId=${target.id}&viewerDiscordUserId=${interaction.user.id}`,
    ).catch((error: unknown) => {
      console.error("View report failed:", errorMessage(error));
    });

    const avatarUrl = target.displayAvatarURL({ extension: "png", size: 512 });
    const key = switches.cache ? cardKey(found.card, avatarUrl) : undefined;
    const drawn = startTimer();
    const stored = key ? await readCard(target.id, key) : null;
    const hit =
      stored && (!stored.clock || stored.clock.minute === minuteOf(Date.now()))
        ? stored
        : null;
    timing.cache = key ? (hit ? "hit" : stored ? "stamped" : "miss") : "off";
    const card = hit
      ? { ...hit, queue: 0, avatar: "cached", phases: {} }
      : await cardRenderer
          .render(
            found.card,
            avatarUrl,
            switches.fps,
            stored?.clock && { ...stored, clock: stored.clock },
          )
          .catch((error: unknown) => {
            console.error("Card render failed:", errorMessage(error));
            return null;
          });
    if (!card) {
      timing.outcome = "render-failed";
      return await handBack();
    }
    lines.push(
      `Card ready: ${seconds(drawn())}, ${
        hit
          ? "already saved in the cache"
          : `${stored ? "saved card, clock redrawn" : `drawn now, cache ${timing.cache}`} (${Object.entries(
              card.phases,
            )
              .map(([name, ms]) => `${name} ${seconds(ms)}`)
              .join(", ")})`
      }`,
      `Card: ${card.layout}, ${(card.bytes.byteLength / 1e6).toFixed(2)} MB, ${switches.fps} fps`,
    );
    Object.assign(timing, {
      fps: switches.fps,
      queue: card.queue,
      bytes: card.bytes.byteLength,
      extension: card.extension,
      layout: card.layout,
      targets: card.targets,
      avatar: card.avatar,
      ...Object.fromEntries(
        Object.entries(card.phases).map(([name, ms]) => [`draw_${name}`, ms]),
      ),
    });

    clearTimeout(deferTimer);
    if (card.bytes.byteLength > interaction.attachmentSizeLimit) {
      await notice(unavailable("The card couldn't be posted"));
      timing.outcome = "too-large";
      return true;
    }
    const message = {
      files: [
        new AttachmentBuilder(
          Buffer.from(
            card.bytes.buffer,
            card.bytes.byteOffset,
            card.bytes.byteLength,
          ),
          {
            name: `polycord-card.${card.extension}`,
          },
        ),
      ],
      components: [
        polycordLink("View profile", `/en/u/${found.card.profileId}`),
      ],
      allowedMentions: { parse: [] as never[] },
    };
    const readyAge = entryAge + total();
    const upload =
      UPLOAD_FLOOR_MS + card.bytes.byteLength / UPLOAD_BYTES_PER_MS;
    if (owner === "open" && readyAge + upload > 2800) {
      owner = "deferred";
      deferral = timed("Thinking… shown, card too big to post directly", () =>
        interaction.deferReply(),
      );
    }
    timing.readyAge = readyAge;
    const delivery = startTimer();
    if (owner === "open") {
      await timed("Posted directly, no thinking…", () =>
        interaction.reply(message),
      );
      timing.mode = "direct";
    } else {
      await deferral;
      await timed("Upload to Discord", () => interaction.editReply(message));
      timing.mode = "deferred";
    }
    timing.delivery = delivery();
    timing.outcome = "sent";
    timing.total = total();
    if (switches.trace && interaction.user.id === config.ids.owner)
      await report().catch((error: unknown) =>
        console.error("Trace reply failed:", errorMessage(error)),
      );
    if (key && !hit && card.avatar !== "timeout")
      writeCard(target.id, { ...card, key }).catch((error: unknown) =>
        console.error("Card cache write failed:", errorMessage(error)),
      );
  } catch (error) {
    console.error("Card reply failed:", errorMessage(error));
    timing.outcome = "reply-failed";
  } finally {
    clearTimeout(deferTimer);
    timing.total ??= total();
    record(timing);
  }
  return true;
};
