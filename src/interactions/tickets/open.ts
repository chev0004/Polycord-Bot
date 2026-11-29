import {
  LabelBuilder,
  MessageFlags,
  ModalBuilder,
  StringSelectMenuBuilder,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";
import type { InteractionModule } from "../../handlers/interactionHandler.js";
import { findOpenTicket, ticketTopics } from "../../utils/tickets.js";

export default {
  customId: "ticket-open",
  inHouse: true,
  async execute(interaction) {
    if (!interaction.isButton() || !interaction.inCachedGuild()) return;
    const open = await findOpenTicket(
      interaction.guild,
      interaction.user.username,
    );
    if (open) {
      await interaction.reply({
        content: `You already have an open ticket: ${open}`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }
    await interaction.showModal(
      new ModalBuilder()
        .setCustomId("ticket-submit")
        .setTitle("Open a ticket")
        .addLabelComponents(
          new LabelBuilder()
            .setLabel("Topic")
            .setStringSelectMenuComponent(
              new StringSelectMenuBuilder()
                .setCustomId("topic")
                .setPlaceholder("Pick a topic")
                .addOptions(ticketTopics),
            ),
          new LabelBuilder()
            .setLabel("Details")
            .setTextInputComponent(
              new TextInputBuilder()
                .setCustomId("details")
                .setStyle(TextInputStyle.Paragraph)
                .setPlaceholder(
                  "Tell us what this is about. Links, usernames and screenshots help.",
                )
                .setMaxLength(1500),
            ),
        ),
    );
  },
} satisfies InteractionModule;
