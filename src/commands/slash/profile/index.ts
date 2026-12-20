import { extname } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { AttachmentBuilder, MessageFlags } from "discord.js";
import { config } from "../../../config/env.js";
import { Colors } from "../../../constants/Colors.js";
import { replyWithCard } from "../../../profile/reply.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { errorMessage } from "../../../utils/errorMessage.js";
import {
  polycordFetch,
  polycordLink,
  polycordNotice,
} from "../../../utils/polycord.js";

const REPLY_DEADLINE_MS = 1500;
const DIRECT_UPLOAD_BYTES = 1_000_000;

const loadCard = async (
  discordUserId: string,
  viewerDiscordUserId: string,
  isOther: boolean,
) => {
  const lookup = await polycordFetch(
    `/api/bot/profile-card?discordUserId=${discordUserId}${isOther ? `&viewerDiscordUserId=${viewerDiscordUserId}` : ""}`,
  ).catch((error: unknown) => {
    console.error("Card lookup failed:", errorMessage(error));
    return null;
  });
  if (!lookup?.ok) {
    return {
      notice:
        lookup?.status === 404
          ? isOther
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
              )
          : polycordNotice(
              Colors.cherry,
              "Polycord couldn't be reached",
              "Try again in a moment.",
            ),
    };
  }

  const { profilePath, cardPath } = (await lookup.json()) as {
    profilePath: string;
    cardPath: string;
  };
  const cardUrl = new URL(cardPath, config.urls.polycord).toString();
  const rendered = await fetch(cardUrl).catch((error: unknown) => {
    console.error("Card fetch failed:", errorMessage(error));
    return null;
  });
  if (!rendered?.ok) {
    if (rendered) console.error("Card render failed:", rendered.status);
    return {
      notice: polycordNotice(
        Colors.cherry,
        "The card couldn't be drawn",
        "Try again in a moment.",
      ),
    };
  }
  return {
    profilePath,
    cardPath,
    cardUrl,
    image: await rendered.arrayBuffer(),
  };
};

export default createCommand(
  "profile",
  "Post your Polycord profile card",
  async (interaction) => {
    if (config.card.fast && (await replyWithCard(interaction))) return;
    const target = interaction.options.getUser("user");
    const loading = loadCard(
      (target ?? interaction.user).id,
      interaction.user.id,
      target !== null && target.id !== interaction.user.id,
    );
    const age = Math.max(0, Date.now() - interaction.createdTimestamp);
    const early = await Promise.race([
      loading,
      delay(Math.max(0, REPLY_DEADLINE_MS - age)),
    ]);
    if (!early && !interaction.deferred) await interaction.deferReply();
    const card = early ?? (await loading);

    if ("notice" in card) {
      if (!interaction.deferred) {
        await interaction.reply({
          ...card.notice,
          flags: MessageFlags.Ephemeral,
        });
        return;
      }
      await interaction.deleteReply();
      await interaction.followUp({
        ...card.notice,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const { profilePath, cardPath, cardUrl, image } = card;
    const message = {
      ...(image.byteLength <= interaction.attachmentSizeLimit
        ? {
            files: [
              new AttachmentBuilder(Buffer.from(image), {
                name: `polycord-card${extname(cardPath)}`,
              }),
            ],
          }
        : { content: cardUrl }),
      components: [polycordLink("View profile", profilePath)],
      allowedMentions: { parse: [] },
    };
    if (!interaction.deferred && image.byteLength <= DIRECT_UPLOAD_BYTES) {
      await interaction.reply(message);
      return;
    }
    if (!interaction.deferred) await interaction.deferReply();
    await interaction.editReply(message);
  },
  {
    guildOnly: false,
    setup: (builder) => {
      builder.addUserOption((option) =>
        option
          .setName("user")
          .setDescription("Whose profile card to post, yours by default"),
      );
      return builder;
    },
  },
);
