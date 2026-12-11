import type { GuildMember } from "discord.js";
import { config } from "../../config/env.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";

const giveRole = async (member: GuildMember) => {
  const role = config.roles.member;
  if (member.user.bot || member.roles.cache.has(role)) return;
  await member.roles.add(role);
};

const logFailure = (error: unknown) =>
  console.error("Member role failed:", errorMessage(error));

export default createListener("Member role", "clientReady", async (client) => {
  if (!config.roles.member) return;
  client.on("guildMemberAdd", (member) => {
    if (member.guild.id === config.ids.guild) {
      giveRole(member).catch(logFailure);
    }
  });
  const guild = await client.guilds.fetch(config.ids.guild);
  let after: string | undefined;
  do {
    const members = await guild.members.list({ limit: 1000, after });
    for (const member of members.values()) {
      await giveRole(member).catch(logFailure);
    }
    after = members.size === 1000 ? members.lastKey() : undefined;
  } while (after);
});
