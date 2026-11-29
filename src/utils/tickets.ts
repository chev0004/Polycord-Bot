import type { Guild } from "discord.js";
import { config } from "../config/env.js";

export const ticketTopics = [
  { value: "account", label: "Account or profile", emoji: "👤" },
  { value: "report", label: "Report a member", emoji: "🚩" },
  { value: "advertising", label: "Advertising", emoji: "📢" },
  { value: "partnership", label: "Partnership", emoji: "🤝" },
  { value: "supporter", label: "Supporter perks", emoji: "💎" },
  { value: "other", label: "Something else", emoji: "💬" },
];

export const findOpenTicket = async (guild: Guild, username: string) => {
  const { threads } = await guild.channels.fetchActiveThreads();
  return threads.find(
    (thread) =>
      thread.parentId === config.channels.tickets &&
      thread.name.slice(thread.name.indexOf("-") + 1) === username,
  );
};
