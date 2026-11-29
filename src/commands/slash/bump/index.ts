import { setTimeout as delay } from "node:timers/promises";
import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  type EmbedBuilder,
  type HexColorString,
  MessageFlags,
  type User,
} from "discord.js";
import { Colors } from "../../../constants/Colors.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { errorMessage } from "../../../utils/errorMessage.js";
import {
  polycordEmbed,
  polycordFetch,
  polycordUrl,
} from "../../../utils/polycord.js";

const REPLY_GRACE_MS = 2000;

type Outcome = {
  embed: EmbedBuilder;
  link?: { label: string; path: string };
  ephemeral: boolean;
};

const unixTime = (iso: string) => Math.floor(new Date(iso).getTime() / 1000);

const unreachable = (): Outcome => ({
  embed: polycordEmbed(Colors.sakura)
    .setTitle("Polycord couldn't be reached")
    .setDescription("Your profile wasn't bumped. Try again in a moment."),
  ephemeral: true,
});

const bump = async (user: User): Promise<Outcome> => {
  const response = await polycordFetch("/api/bot/bump", {
    method: "POST",
    body: JSON.stringify({ discordUserId: user.id }),
  }).catch((error: unknown) => {
    console.error("Bump failed:", errorMessage(error));
    return null;
  });
  if (!response) return unreachable();

  if (response.status === 404) {
    return {
      embed: polycordEmbed(Colors.polycord)
        .setTitle("No public profile yet")
        .setDescription(
          "Create a Polycord profile or make yours public, then bump it to the top of Discover.",
        ),
      link: { label: "Set up profile", path: "/en/profile" },
      ephemeral: true,
    };
  }

  if (response.status === 429) {
    const { nextBumpAt } = (await response.json()) as { nextBumpAt?: string };
    return {
      embed: polycordEmbed(Colors.cherry)
        .setTitle("Bump on cooldown")
        .setDescription(
          nextBumpAt
            ? `You can bump again <t:${unixTime(nextBumpAt)}:R>, at <t:${unixTime(nextBumpAt)}:t>.`
            : "Too many bumps at once. Try again in a minute.",
        ),
      ephemeral: true,
    };
  }

  if (!response.ok) {
    console.error("Bump failed:", response.status);
    return unreachable();
  }

  const { nextBumpAt, profilePath, cardColor } = (await response.json()) as {
    nextBumpAt: string;
    profilePath: string;
    cardColor?: HexColorString;
  };
  return {
    embed: polycordEmbed(cardColor ?? Colors.sage)
      .setTitle("Profile bumped")
      .setDescription(
        `${user} is back at the top of Discover.\nNext bump <t:${unixTime(nextBumpAt)}:R>.`,
      )
      .setThumbnail(user.displayAvatarURL())
      .setTimestamp(),
    link: { label: "View profile", path: profilePath },
    ephemeral: false,
  };
};

export default createCommand(
  "bump",
  "Bump your Polycord profile to the top of Discover",
  async (interaction) => {
    const bumping = bump(interaction.user);
    const early = await Promise.race([bumping, delay(REPLY_GRACE_MS)]);
    if (!early) await interaction.deferReply();
    const { embed, link, ephemeral } = early ?? (await bumping);

    const message = {
      embeds: [embed],
      components: link
        ? [
            new ActionRowBuilder<ButtonBuilder>().addComponents(
              new ButtonBuilder()
                .setStyle(ButtonStyle.Link)
                .setLabel(link.label)
                .setURL(polycordUrl(link.path)),
            ),
          ]
        : [],
    };

    if (!interaction.deferred) {
      await interaction.reply({
        ...message,
        ...(ephemeral && { flags: MessageFlags.Ephemeral }),
      });
      return;
    }
    if (!ephemeral) {
      await interaction.editReply(message);
      return;
    }
    await interaction.deleteReply();
    await interaction.followUp({ ...message, flags: MessageFlags.Ephemeral });
  },
  { guildOnly: false },
);
