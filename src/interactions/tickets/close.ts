import {
  ButtonBuilder,
  ButtonStyle,
  ContainerBuilder,
  MessageFlags,
  resolveColor,
  TextDisplayBuilder,
} from "discord.js";
import { Colors } from "../../constants/Colors.js";
import type { InteractionModule } from "../../handlers/interactionHandler.js";
// import { polycordEmbed } from "../../utils/polycord.js";
// import { logTicket } from "../../utils/tickets.js";

export default {
  customId: "ticket-close",
  inHouse: true,
  async execute(interaction) {
    if (
      !interaction.isButton() ||
      !interaction.inCachedGuild() ||
      !interaction.channel?.isThread()
    )
      return;
    await interaction.reply({
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { parse: [] },
      components: [
        new ContainerBuilder()
          .setAccentColor(resolveColor(Colors.polycord))
          .addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
              `### 🔒 Ticket closed\nClosed by ${interaction.user} <t:${Math.floor(Date.now() / 1000)}:R>.`,
            ),
          )
          .addActionRowComponents((row) =>
            row.addComponents(
              new ButtonBuilder()
                .setCustomId("ticket-delete")
                .setLabel("Delete ticket")
                .setEmoji("🗑️")
                .setStyle(ButtonStyle.Danger),
            ),
          ),
      ],
    });
    await interaction.channel.edit({ locked: true, archived: true });
    // await logTicket(
    // interaction.guild,
    // polycordEmbed(Colors.sage)
    // .setTitle("Ticket closed")
    // .setDescription(
    // `${interaction.user} closed [${interaction.channel.name}](${interaction.channel.url}).`,
    // ),
    // );
  },
} satisfies InteractionModule;
