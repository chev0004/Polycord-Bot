import { validateEnvVars } from "../utils/validators/envValidator.js";

const requiredEnvVars = ["TOKEN", "CLIENT_ID", "GUILD_ID", "OWNER_ID"];

validateEnvVars(requiredEnvVars);

const guildId = process.env.GUILD_ID as string;
const testGuildId = process.env.TEST_GUILD_ID as string | undefined;
export const isTestInstance = Boolean(testGuildId) && guildId === testGuildId;

export const config = {
  tokens: {
    discord: process.env.TOKEN as string,
  },
  ids: {
    client: process.env.CLIENT_ID as string,
    guild: process.env.GUILD_ID as string,
    testGuild: process.env.TEST_GUILD_ID as string,
    owner: process.env.OWNER_ID as string,
  },
  channels: {} as Record<string, string>,
  roles: {} as Record<string, string>,
} as const;
