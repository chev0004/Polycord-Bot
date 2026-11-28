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
    );
    const early = await Promise.race([request, delay(LOOKUP_GRACE_MS)]);
    if (!early) await interaction.deferReply();
    const lookup = early ?? (await request);
    if (!lookup.ok) {
      await fail(
        lookup.status === 404
          ? `You don't have a visible Polycord profile. Create one or make it public at ${new URL("/en/profile", config.urls.polycord)}`
          : "Polycord couldn't be reached. Try again in a moment.",
      );
      return;
    }

    const { profilePath, cardPath } = (await lookup.json()) as {
      profilePath: string;
      cardPath: string;
    };
    const cardUrl = new URL(cardPath, config.urls.polycord).toString();
    if (!interaction.deferred) await interaction.deferReply();
    const rendered = await fetch(cardUrl).catch((error: unknown) => {
      console.error("Card fetch failed:", errorMessage(error));
      return null;
    });
    const gif = rendered?.ok ? await rendered.arrayBuffer() : null;

    if (!gif) {
      if (rendered) console.error("Card render failed:", rendered.status);
      await fail(
        "Your card couldn't be drawn right now. Try again in a moment.",
      );
      return;
    }

    const fits = gif.byteLength <= interaction.attachmentSizeLimit;
    await interaction.editReply({
      ...(fits
        ? {
            files: [
              new AttachmentBuilder(Buffer.from(gif), {
                name: `polycord-card${extname(cardPath)}`,
              }),
            ],
          }
        : { content: cardUrl }),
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
