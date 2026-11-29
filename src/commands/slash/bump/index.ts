import { setTimeout as delay } from "node:timers/promises";
import { type HexColorString, MessageFlags, type User } from "discord.js";
import { Colors } from "../../../constants/Colors.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { errorMessage } from "../../../utils/errorMessage.js";
import {
  polycordEmbed,
  polycordFetch,
  polycordLink,
  polycordNotice,
} from "../../../utils/polycord.js";

const REPLY_GRACE_MS = 2000;

type Outcome = {
  message: ReturnType<typeof polycordNotice>;
  ephemeral: boolean;
};

const unixTime = (iso: string) => Math.floor(new Date(iso).getTime() / 1000);

const unreachable = (): Outcome => ({
  message: polycordNotice(
    Colors.cherry,
    "Polycord couldn't be reached",
    "Your profile wasn't bumped. Try again in a moment.",
  ),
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
      message: polycordNotice(
        Colors.polycord,
        "No public profile yet",
        "Create a Polycord profile or make yours public, then bump it to the top of Discover.",
        ["Set up profile", "/en/profile"],
      ),
      ephemeral: true,
    };
  }

  if (response.status === 429) {
    const { nextBumpAt } = (await response.json()) as { nextBumpAt?: string };
    return {
      message: polycordNotice(
        Colors.cherry,
        "Bump on cooldown",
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
    message: {
      embeds: [
        polycordEmbed(cardColor ?? Colors.sage)
          .setTitle("Profile bumped")
          .setDescription(
            `${user} is back at the top of Discover.\nNext bump <t:${unixTime(nextBumpAt)}:R>.`,
          )
          .setThumbnail(user.displayAvatarURL())
          .setTimestamp(),
      ],
      components: [polycordLink("View profile", profilePath)],
    },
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
    const { message, ephemeral } = early ?? (await bumping);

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
