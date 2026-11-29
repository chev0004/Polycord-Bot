import { config } from "../config/env.js";
export const homeChannel = async (client, channelId) => (await client.guilds.fetch(config.ids.guild)).channels.fetch(channelId);
