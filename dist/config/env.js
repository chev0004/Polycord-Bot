import { validateEnvVars } from "../utils/validators/envValidator.js";
const requiredEnvVars = ["TOKEN", "CLIENT_ID", "GUILD_ID", "OWNER_ID"];
validateEnvVars(requiredEnvVars);
const guildId = process.env.GUILD_ID;
const testGuildId = process.env.TEST_GUILD_ID;
export const isTestInstance = Boolean(testGuildId) && guildId === testGuildId;
export const config = {
    tokens: {
        discord: process.env.TOKEN,
    },
    ids: {
        client: process.env.CLIENT_ID,
        guild: process.env.GUILD_ID,
        testGuild: process.env.TEST_GUILD_ID,
        owner: process.env.OWNER_ID,
    },
    channels: {},
    roles: {},
};
