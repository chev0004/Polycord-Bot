import {
  ChannelType,
  LabelBuilder,
  MessageFlags,
  ModalBuilder,
  PermissionFlagsBits,
  TextInputBuilder,
  TextInputStyle,
} from "discord.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { postText } from "../../../utils/post.js";

export default createCommand(
  "post",
  "Post a message as Polycord",
  async (interaction) => {
    const channel = interaction.options.getChannel("channel", true, [
      ChannelType.GuildText,
      ChannelType.GuildAnnouncement,
    ]);
    const link = interaction.options.getString("message");
    const needed = [
      PermissionFlagsBits.ViewChannel,
      PermissionFlagsBits.SendMessages,
    ];
    const me = await interaction.guild.members.fetchMe();
    if (!channel.permissionsFor(me).has(needed)) {
      await interaction.reply({
        content: `I can't send messages in ${channel}.`,
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    const input = new TextInputBuilder()
      .setCustomId("text")
      .setStyle(TextInputStyle.Paragraph)
      .setMaxLength(4000);
    let id = "";
    if (link) {
      const message = await channel.messages
        .fetch(link.match(/\d+$/)?.[0] ?? link)
        .catch(() => null);
      const text = message?.author.id === me.id && postText(message);
      if (!message || !text) {
        await interaction.reply({
          content: `Couldn't find that post in ${channel}. Paste its message link or ID.`,
          flags: MessageFlags.Ephemeral,
        });
        return;
      }
      id = message.id;
      input.setValue(text);
    }

    await interaction.showModal(
      new ModalBuilder()
        .setCustomId(`post-submit:${channel.id}:${id}`)
        .setTitle(id ? "Edit post" : "New post")
        .addLabelComponents(
          new LabelBuilder().setLabel("Text").setTextInputComponent(input),
        ),
    );
  },
  {
    adminOnly: true,
    inHouse: true,
    setup: (builder) => {
      builder
        .addChannelOption((option) =>
          option
            .setName("channel")
            .setDescription("Where the post goes")
            .addChannelTypes(
              ChannelType.GuildText,
              ChannelType.GuildAnnouncement,
            )
            .setRequired(true),
        )
        .addStringOption((option) =>
          option
            .setName("message")
            .setDescription("Link or ID of an earlier post to edit"),
        );
      return builder;
    },
  },
);
