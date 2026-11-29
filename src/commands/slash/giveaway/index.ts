import { MessageFlags, type TextChannel } from "discord.js";
import { config } from "../../../config/env.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import {
  ENTRY_EMOJI,
  finishGiveaway,
  giveawayContent,
  giveawayEnd,
  giveawayMessage,
  rerollGiveaway,
} from "../../../utils/giveaways.js";

const UNITS: Record<string, number> = { m: 60, h: 3600, d: 86400, w: 604800 };
const MAX_SECONDS = 60 * 86400;

const parseDuration = (value: string) => {
  const match = value.trim().match(/^(\d+)\s*([mhdw])$/i);
  return match ? Number(match[1]) * UNITS[match[2].toLowerCase()] : null;
};

export default createCommand(
  "giveaway",
  "Run giveaways in this server",
  async (interaction) => {
    const channel = (await interaction.guild.channels.fetch(
      config.channels.giveaways,
    )) as TextChannel;
    const subcommand = interaction.options.getSubcommand();

    if (subcommand === "start") {
      const seconds = parseDuration(
        interaction.options.getString("duration", true),
      );
      if (!seconds || seconds > MAX_SECONDS) {
        await interaction.reply({
          content: "Use a duration like 30m, 12h, 3d or 2w, up to 60 days.",
          flags: MessageFlags.Ephemeral,
        });
        return;
      }
      const message = await channel.send({
        flags: MessageFlags.IsComponentsV2,
        allowedMentions: { parse: [] },
        ...giveawayMessage(
          giveawayContent({
            prize: interaction.options.getString("prize", true),
            description: interaction.options.getString("description"),
            end: Math.floor(Date.now() / 1000) + seconds,
            winners: interaction.options.getInteger("winners") ?? 1,
            minEntries: interaction.options.getInteger("min_entries"),
            profileRequired:
              interaction.options.getBoolean("profile_required") ?? true,
          }),
        ),
      });
      await message.react(ENTRY_EMOJI);
      await interaction.reply({
        content: `Giveaway posted: ${message.url}`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const id = interaction.options
      .getString("message", true)
      .match(/\d+$/)?.[0];
    const message = id
      ? await channel.messages.fetch(id).catch(() => null)
      : null;
    if (!message) {
      await interaction.reply({
        content: `Couldn't find that giveaway in ${channel}. Paste its message link or ID.`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    if (subcommand === "end") {
      if (!giveawayEnd(message)) {
        await interaction.editReply("That giveaway has already ended.");
        return;
      }
      await finishGiveaway(message);
      await interaction.editReply(`Giveaway ended: ${message.url}`);
      return;
    }

    const winners = await rerollGiveaway(
      message,
      interaction.options.getInteger("winners") ?? 1,
    );
    await interaction.editReply(
      winners.length
        ? `Rerolled: ${message.url}`
        : "No other eligible entries to pick from.",
    );
  },
  {
    adminOnly: true,
    inHouse: true,
    setup: (builder) =>
      builder
        .addSubcommand((sub) =>
          sub
            .setName("start")
            .setDescription("Start a giveaway in the giveaways channel")
            .addStringOption((option) =>
              option
                .setName("prize")
                .setDescription("What winners get, shown as the title")
                .setRequired(true)
                .setMaxLength(100),
            )
            .addStringOption((option) =>
              option
                .setName("duration")
                .setDescription("How long it runs, like 30m, 12h, 3d or 2w")
                .setRequired(true),
            )
            .addIntegerOption((option) =>
              option
                .setName("winners")
                .setDescription("How many winners to pick (default 1)")
                .setMinValue(1)
                .setMaxValue(20),
            )
            .addStringOption((option) =>
              option
                .setName("description")
                .setDescription("Extra details shown under the title")
                .setMaxLength(500),
            )
            .addIntegerOption((option) =>
              option
                .setName("min_entries")
                .setDescription("Draw no winners unless this many people enter")
                .setMinValue(2)
                .setMaxValue(100000),
            )
            .addBooleanOption((option) =>
              option
                .setName("profile_required")
                .setDescription(
                  "Only people with a public Polycord profile can win (default true)",
                ),
            ),
        )
        .addSubcommand((sub) =>
          sub
            .setName("end")
            .setDescription("End a giveaway now and pick its winners")
            .addStringOption((option) =>
              option
                .setName("message")
                .setDescription("The giveaway's message link or ID")
                .setRequired(true),
            ),
        )
        .addSubcommand((sub) =>
          sub
            .setName("reroll")
            .setDescription("Pick new winners for an ended giveaway")
            .addStringOption((option) =>
              option
                .setName("message")
                .setDescription("The giveaway's message link or ID")
                .setRequired(true),
            )
            .addIntegerOption((option) =>
              option
                .setName("winners")
                .setDescription("How many new winners to pick (default 1)")
                .setMinValue(1)
                .setMaxValue(20),
            ),
        ),
  },
);
