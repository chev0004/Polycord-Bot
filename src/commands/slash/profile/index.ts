import { extname } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import {
  ActionRowBuilder,
  AttachmentBuilder,
  ButtonBuilder,
  ButtonStyle,
  MessageFlags,
} from "discord.js";
import { config } from "../../../config/env.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { errorMessage } from "../../../utils/errorMessage.js";
import { polycordFetch } from "../../../utils/polycord.js";

const LOOKUP_GRACE_MS = 2000;

export default createCommand(
  "profile",
  "Post your Polycord profile card",
  async (interaction) => {
    const fail = async (content: string) => {
      if (!interaction.deferred) {
        await interaction.reply({ content, flags: MessageFlags.Ephemeral });
        return;
      }
      await interaction.deleteReply();
      await interaction.followUp({ content, flags: MessageFlags.Ephemeral });
    };

    const request = polycordFetch(
      `/api/bot/profile-card?discordUserId=${interaction.user.id}`,
    ).catch((error: unknown) => {
      console.error("Card lookup failed:", errorMessage(error));
      return null;
    });
    const early = await Promise.race([request, delay(LOOKUP_GRACE_MS)]);
    if (early === undefined) await interaction.deferReply();
    const card = early ?? (await request);
    const image = card?.ok ? await card.arrayBuffer() : null;

    if (!card || !image) {
      if (card && card.status !== 404)
        console.error("Card lookup failed:", card.status);
      await fail(
        card?.status === 404
          ? `You don't have a visible Polycord profile. Create one or make it public at ${new URL("/en/profile", config.urls.polycord)}`
          : card?.status === 502
            ? "Your card couldn't be drawn right now. Try again in a moment."
            : "Polycord couldn't be reached. Try again in a moment.",
      );
      return;
    }

    const cardPath = card.headers.get("x-card-path") as string;
    const profilePath = card.headers.get("x-profile-path") as string;
    if (!interaction.deferred) await interaction.deferReply();
    const fits = image.byteLength <= interaction.attachmentSizeLimit;
    await interaction.editReply({
      ...(fits
        ? {
            files: [
              new AttachmentBuilder(Buffer.from(image), {
                name: `polycord-card${extname(cardPath)}`,
              }),
            ],
          }
        : { content: new URL(cardPath, config.urls.polycord).toString() }),
      components: [
        new ActionRowBuilder<ButtonBuilder>().addComponents(
          new ButtonBuilder()
            .setStyle(ButtonStyle.Link)
            .setLabel("View profile")
            .setURL(new URL(profilePath, config.urls.polycord).toString()),
        ),
      ],
    });
  },
  { guildOnly: false },
);
