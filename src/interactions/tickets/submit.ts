import {
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  ContainerBuilder,
  MessageFlags,
  resolveColor,
  SeparatorBuilder,
  type TextChannel,
  TextDisplayBuilder,
  ThreadAutoArchiveDuration,
} from "discord.js";
import { config } from "../../config/env.js";
import { Colors } from "../../constants/Colors.js";
import type { InteractionModule } from "../../handlers/interactionHandler.js";
// import { polycordEmbed } from "../../utils/polycord.js";
// import { logTicket } from "../../utils/tickets.js";
import { ticketTopics } from "../../utils/tickets.js";

export default {
  customId: "ticket-submit",
  inHouse: true,
  async execute(interaction) {
    if (!interaction.isModalSubmit() || !interaction.inCachedGuild()) return;
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    const [value] = interaction.fields.getStringSelectValues("topic");
    const topic =
      ticketTopics.find((topic) => topic.value === value) ?? ticketTopics[5];
    const details = interaction.fields.getTextInputValue("details");
    const staff = config.roles.tickets?.split(",") ?? [];
    const channel = (await interaction.guild.channels.fetch(
      config.channels.tickets,
    )) as TextChannel;
    const thread = await channel.threads.create({
      name: `${topic.value}-${interaction.user.username}`,
      type: ChannelType.PrivateThread,
      invitable: false,
      autoArchiveDuration: ThreadAutoArchiveDuration.OneWeek,
    });
    await thread.members.add(interaction.user.id);
    await thread.send({
      flags: MessageFlags.IsComponentsV2,
      allowedMentions: { roles: staff },
      components: [
        new ContainerBuilder()
          .setAccentColor(resolveColor(Colors.polycord))
          .addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
              `### ${topic.emoji} ${topic.label}\n${details.replace(/^/gm, "> ")}`,
            ),
            new TextDisplayBuilder().setContent(
              `-# Opened by ${interaction.user} ${staff.map((id) => `<@&${id}>`).join(" ")}`,
            ),
          )
          .addSeparatorComponents(new SeparatorBuilder())
          .addActionRowComponents((row) =>
            row.addComponents(
              new ButtonBuilder()
                .setCustomId("ticket-close")
                .setLabel("Close ticket")
                .setEmoji("🔒")
                .setStyle(ButtonStyle.Secondary),
            ),
          ),
      ],
    });
    await interaction.editReply(`Your ticket is open: ${thread}`);
    // await logTicket(
    // interaction.guild,
    // polycordEmbed(Colors.polycord)
    // .setTitle("Ticket opened")
    // .setDescription(
    // `${interaction.user} opened [${thread.name}](${thread.url}).`,
    // )
    // .addFields({ name: "Topic", value: `${topic.emoji} ${topic.label}` }),
    // );
  },
} satisfies InteractionModule;
