import { validateEnvVars } from "../utils/validators/envValidator.js";
const requiredEnvVars = [
    "TOKEN",
    "CLIENT_ID",
    "GUILD_ID",
    "OWNER_ID",
    "POLYCORD_URL",
    "POLYCORD_BOT_KEY",
];
validateEnvVars(requiredEnvVars);
const guildId = process.env.GUILD_ID;
const testGuildId = process.env.TEST_GUILD_ID;
export const isTestInstance = Boolean(testGuildId) && guildId === testGuildId;
export const config = {
    tokens: {
        discord: process.env.TOKEN,
        polycord: process.env.POLYCORD_BOT_KEY,
    },
    ids: {
        client: process.env.CLIENT_ID,
        guild: process.env.GUILD_ID,
        testGuild: process.env.TEST_GUILD_ID,
        owner: process.env.OWNER_ID,
        supporterSku: process.env.SUPPORTER_SKU_ID,
    },
    channels: {
        partners: process.env.PARTNERS_CHANNEL_ID,
        tickets: process.env.TICKETS_CHANNEL_ID,
        modLog: process.env.MOD_LOG_CHANNEL_ID,
        giveaways: process.env.GIVEAWAYS_CHANNEL_ID,
    },
    roles: {
        supporter: process.env.SUPPORTER_ROLE_ID,
        member: process.env.MEMBER_ROLE_ID,
        tickets: process.env.TICKET_ROLE_IDS,
    },
    urls: {
        polycord: process.env.POLYCORD_URL,
    },
    card: {
        fast: process.env.PROFILE_FAST === "true",
        databaseUrl: process.env.CARD_DATABASE_URL,
        timingLog: process.env.PROFILE_TIMING_LOG,
        cacheDir: process.env.PROFILE_CACHE_DIR || "cache/cards",
        cacheBytes: Number(process.env.PROFILE_CACHE_BYTES || 4 * 1024 ** 3),
    },
};
if (config.card.fast && !config.card.databaseUrl)
    throw new Error("PROFILE_FAST requires CARD_DATABASE_URL.");
