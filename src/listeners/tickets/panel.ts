import {
  ButtonBuilder,
  ButtonStyle,
  ContainerBuilder,
  MessageFlags,
  PermissionFlagsBits,
  resolveColor,
  SectionBuilder,
  TextDisplayBuilder,
  ThumbnailBuilder,
} from "discord.js";
import { config } from "../../config/env.js";
import { Colors } from "../../constants/Colors.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { homeChannel } from "../../utils/homeGuild.js";
import { polycordUrl } from "../../utils/polycord.js";

const openTicketButtonId = "ticket-open";

const panel = () =>
  new ContainerBuilder()
    .setAccentColor(resolveColor(Colors.polycord))
    .addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            "### Support tickets\nOpen a ticket to talk to the Polycord team in private. Use it for account problems, reporting a member, advertising or partnerships.\n\nInclude your Polycord profile link and screenshots if you have them. The team is notified when you open a ticket, so there's no need to ping anyone.",
          ),
        )
        .setThumbnailAccessory(
          new ThumbnailBuilder().setURL(polycordUrl("/icon-192.png")),
        ),
    )
    .addActionRowComponents((row) =>
      row.addComponents(
        new ButtonBuilder()
          .setCustomId(openTicketButtonId)
          .setLabel("Open a ticket")
          .setEmoji("🎫")
          .setStyle(ButtonStyle.Primary),
      ),
    );

export default createListener("Ticket panel", "clientReady", async (client) => {
  const channelId = config.channels.tickets;
  if (!channelId) return;
  const channel = await homeChannel(client, channelId);
  if (
    !channel?.isTextBased() ||
    !channel
      .permissionsFor(client.user)
      ?.has(PermissionFlagsBits.ReadMessageHistory)
  ) {
    return;
  }

  const pageSize = 100;
  let before: string | undefined;
  do {
    const messages = await channel.messages.fetch({
      before,
      limit: pageSize,
      cache: false,
    });
    if (
      messages.some(
        (message) =>
          message.author.id === client.user.id &&
          message.resolveComponent(openTicketButtonId),
      )
    ) {
      return;
    }
    before = messages.size === pageSize ? messages.lastKey() : undefined;
  } while (before);

  await channel.send({
    flags: MessageFlags.IsComponentsV2,
    components: [panel()],
  });
});
