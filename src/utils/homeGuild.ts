import type { Client } from "discord.js";
import { config } from "../config/env.js";

export const homeChannel = async (client: Client<true>, channelId: string) =>
  (await client.guilds.fetch(config.ids.guild)).channels.fetch(channelId);
