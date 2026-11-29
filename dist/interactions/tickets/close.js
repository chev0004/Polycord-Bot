export default {
    customId: "ticket-close",
    async execute(interaction) {
        if (!interaction.isButton() || !interaction.channel?.isThread())
            return;
        await interaction.reply({
            content: `🔒 Ticket closed by ${interaction.user}.`,
            allowedMentions: { parse: [] },
        });
        await interaction.channel.edit({ locked: true, archived: true });
    },
};
