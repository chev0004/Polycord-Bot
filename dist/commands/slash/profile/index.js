import { extname } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { ActionRowBuilder, AttachmentBuilder, ButtonBuilder, ButtonStyle, MessageFlags, } from "discord.js";
import { config } from "../../../config/env.js";
import { createCommand } from "../../../utils/builders/commandBuilder.js";
import { errorMessage } from "../../../utils/errorMessage.js";
import { polycordFetch } from "../../../utils/polycord.js";
const REPLY_GRACE_MS = 2000;
const DIRECT_UPLOAD_BYTES = 1_000_000;
const loadCard = async (discordUserId) => {
    const lookup = await polycordFetch(`/api/bot/profile-card?discordUserId=${discordUserId}`).catch((error) => {
        console.error("Card lookup failed:", errorMessage(error));
        return null;
    });
    if (!lookup?.ok) {
        return {
            notice: lookup?.status === 404
                ? `You don't have a visible Polycord profile. Create one or make it public at ${new URL("/en/profile", config.urls.polycord)}`
                : "Polycord couldn't be reached. Try again in a moment.",
        };
    }
    const { profilePath, cardPath } = (await lookup.json());
    const cardUrl = new URL(cardPath, config.urls.polycord).toString();
    const rendered = await fetch(cardUrl).catch((error) => {
        console.error("Card fetch failed:", errorMessage(error));
        return null;
    });
    if (!rendered?.ok) {
        if (rendered)
            console.error("Card render failed:", rendered.status);
        return {
            notice: "Your card couldn't be drawn right now. Try again in a moment.",
        };
    }
    return {
        profilePath,
        cardPath,
        cardUrl,
        image: await rendered.arrayBuffer(),
    };
};
export default createCommand("profile", "Post your Polycord profile card", async (interaction) => {
    const loading = loadCard(interaction.user.id);
    const early = await Promise.race([loading, delay(REPLY_GRACE_MS)]);
    if (!early)
        await interaction.deferReply();
    const card = early ?? (await loading);
    if ("notice" in card) {
        if (!interaction.deferred) {
            await interaction.reply({
                content: card.notice,
                flags: MessageFlags.Ephemeral,
            });
            return;
        }
        await interaction.deleteReply();
        await interaction.followUp({
            content: card.notice,
            flags: MessageFlags.Ephemeral,
        });
        return;
    }
    const { profilePath, cardPath, cardUrl, image } = card;
    const message = {
        ...(image.byteLength <= interaction.attachmentSizeLimit
            ? {
                files: [
                    new AttachmentBuilder(Buffer.from(image), {
                        name: `polycord-card${extname(cardPath)}`,
                    }),
                ],
            }
            : { content: cardUrl }),
        components: [
            new ActionRowBuilder().addComponents(new ButtonBuilder()
                .setStyle(ButtonStyle.Link)
                .setLabel("View profile")
                .setURL(new URL(profilePath, config.urls.polycord).toString())),
        ],
    };
    if (!interaction.deferred && image.byteLength <= DIRECT_UPLOAD_BYTES) {
        await interaction.reply(message);
        return;
    }
    if (!interaction.deferred)
        await interaction.deferReply();
    await interaction.editReply(message);
}, { guildOnly: false });
