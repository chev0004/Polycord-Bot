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

const DRAWING_NOTICE_MS = 1500;

export default createCommand(
  "profile",
  "Post your Polycord profile card",
  async (interaction) => {
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const lookup = await polycordFetch(
      `/api/bot/profile-card?discordUserId=${interaction.user.id}`,
    );
    if (!lookup.ok) {
      await interaction.editReply(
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
    const card = fetch(cardUrl);
    const notice = setTimeout(() => {
      interaction.editReply("Drawing your card...").catch(() => {});
    }, DRAWING_NOTICE_MS);
    const rendered = await card.catch((error: unknown) => {
      console.error("Card fetch failed:", errorMessage(error));
      return null;
    });
    const gif = rendered?.ok ? await rendered.arrayBuffer() : null;
    clearTimeout(notice);

    if (!gif) {
      if (rendered) console.error("Card render failed:", rendered.status);
      await interaction.editReply(
        "Your card couldn't be drawn right now. Try again in a moment.",
      );
      return;
    }

    const fits = gif.byteLength <= interaction.attachmentSizeLimit;
    await interaction.followUp({
      ...(fits
        ? {
            files: [
              new AttachmentBuilder(Buffer.from(gif), {
                name: "polycord-card.gif",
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
    await interaction.deleteReply();
  },
  { guildOnly: false },
);
