import { MessageFlags } from "discord.js";
import { postMessage } from "../../utils/post.js";
export default {
    customId: "post-submit",
    inHouse: true,
    async execute(interaction) {
        if (!interaction.isModalSubmit() || !interaction.inCachedGuild())
            return;
        await interaction.deferReply({ flags: MessageFlags.Ephemeral });
        const [, channelId, messageId] = interaction.customId.split(":");
        const channel = (await interaction.guild.channels.fetch(channelId));
        const post = postMessage(interaction.fields.getTextInputValue("text"));
        const message = messageId
            ? await channel.messages.edit(messageId, post)
            : await channel.send(post);
        await interaction.editReply(`${messageId ? "Updated" : "Posted"}: ${message.url}`);
    },
};
