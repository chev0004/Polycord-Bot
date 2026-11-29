import type { Client } from "discord.js";
import { config } from "../../config/env.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";
import { homeChannel } from "../../utils/homeGuild.js";
import { polycordFetch } from "../../utils/polycord.js";

const REFRESH_MS = 15 * 60 * 1000;

const refresh = async (client: Client<true>, channelId: string) => {
  const response = await polycordFetch("/api/discovery?count=1");
  if (!response.ok) throw new Error(`Polycord returned ${response.status}`);
  const { total } = (await response.json()) as { total: number };
  const channel = await homeChannel(client, channelId);
  const name = `Partners: ${total}`;
  if (channel?.isVoiceBased() && channel.name !== name) {
    await channel.setName(name);
  }
};

export default createListener("Partner count", "clientReady", (client) => {
  const channelId = config.channels.partners;
  if (!channelId) return;
  const run = () =>
    refresh(client, channelId).catch((error) =>
      console.error("Partner count update failed:", errorMessage(error)),
    );
  run();
  setInterval(run, REFRESH_MS);
});
