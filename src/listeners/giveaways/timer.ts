import type { Client, TextChannel } from "discord.js";
import { config } from "../../config/env.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";
import { finishGiveaway, giveawayEnd } from "../../utils/giveaways.js";
import { homeChannel } from "../../utils/homeGuild.js";

const CHECK_MS = 60 * 1000;

const endDue = async (client: Client<true>, channelId: string) => {
  const channel = (await homeChannel(client, channelId)) as TextChannel;
  const messages = await channel.messages.fetch({ limit: 50 });
  const now = Date.now() / 1000;
  for (const message of messages.values()) {
    const end = message.author.id === client.user.id && giveawayEnd(message);
    if (end && end <= now) await finishGiveaway(message);
  }
};

export default createListener("Giveaway timer", "clientReady", (client) => {
  const channelId = config.channels.giveaways;
  if (!channelId) return;
  const run = () =>
    endDue(client, channelId).catch((error) =>
      console.error("Giveaway check failed:", errorMessage(error)),
    );
  run();
  setInterval(run, CHECK_MS);
});
