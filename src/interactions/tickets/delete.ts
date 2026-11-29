import { MessageFlags, PermissionFlagsBits } from "discord.js";
// import { Colors } from "../../constants/Colors.js";
import type { InteractionModule } from "../../handlers/interactionHandler.js";
// import { polycordEmbed } from "../../utils/polycord.js";
// import { logTicket } from "../../utils/tickets.js";

export default {
  customId: "ticket-delete",
  inHouse: true,
  async execute(interaction) {
    if (
      !interaction.isButton() ||
      !interaction.inCachedGuild() ||
      !interaction.channel?.isThread()
    )
      return;
    if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageThreads)) {
      await interaction.reply({
        content: "Only staff can delete tickets.",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }
    await interaction.deferUpdate();
    // await logTicket(
    // interaction.guild,
    // polycordEmbed(Colors.cherry)
    // .setTitle("Ticket deleted")
    // .setDescription(
    // `${interaction.user} deleted **${interaction.channel.name}**.`,
    // ),
    // );
    await interaction.channel.delete();
  },
} satisfies InteractionModule;
