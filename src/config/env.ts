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

const guildId = process.env.GUILD_ID as string;
const testGuildId = process.env.TEST_GUILD_ID as string | undefined;
export const isTestInstance = Boolean(testGuildId) && guildId === testGuildId;

export const config = {
  tokens: {
    discord: process.env.TOKEN as string,
    polycord: process.env.POLYCORD_BOT_KEY as string,
  },
  ids: {
    client: process.env.CLIENT_ID as string,
    guild: process.env.GUILD_ID as string,
    testGuild: process.env.TEST_GUILD_ID as string,
    owner: process.env.OWNER_ID as string,
    supporterSku: process.env.SUPPORTER_SKU_ID as string,
  },
  channels: {
    partners: process.env.PARTNERS_CHANNEL_ID as string,
    tickets: process.env.TICKETS_CHANNEL_ID as string,
    modLog: process.env.MOD_LOG_CHANNEL_ID as string,
    giveaways: process.env.GIVEAWAYS_CHANNEL_ID as string,
  } as Record<string, string>,
  roles: {
    supporter: process.env.SUPPORTER_ROLE_ID as string,
    member: process.env.MEMBER_ROLE_ID as string,
    tickets: process.env.TICKET_ROLE_IDS as string,
  } as Record<string, string>,
  urls: {
    polycord: process.env.POLYCORD_URL as string,
  },
  card: {
    fast: process.env.PROFILE_FAST === "true",
    databaseUrl: process.env.CARD_DATABASE_URL,
    timingLog: process.env.PROFILE_TIMING_LOG,
    cacheDir: process.env.PROFILE_CACHE_DIR || "cache/cards",
    cacheBytes: Number(process.env.PROFILE_CACHE_BYTES || 4 * 1024 ** 3),
  },
} as const;

if (config.card.fast && !config.card.databaseUrl)
  throw new Error("PROFILE_FAST requires CARD_DATABASE_URL.");
