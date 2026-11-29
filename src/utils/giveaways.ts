import {
  ComponentType,
  ContainerBuilder,
  type Guild,
  type Message,
  resolveColor,
  TextDisplayBuilder,
} from "discord.js";
import { config } from "../config/env.js";
import { Colors } from "../constants/Colors.js";
import { polycordFetch } from "./polycord.js";

export const ENTRY_EMOJI = "🎉";
const ENTER_LINE = `React with ${ENTRY_EMOJI} to enter.`;
const PROFILE_LINE = "Needs a public Polycord profile";
const ENDS = /Ends <t:(\d+):R> \(<t:\d+:f>\)/;

export const giveawayMessage = (content: string) => ({
  components: [
    new ContainerBuilder()
      .setAccentColor(resolveColor(Colors.polycord))
      .addTextDisplayComponents(new TextDisplayBuilder().setContent(content)),
  ],
});

export const giveawayContent = ({
  prize,
  description,
  end,
  winners,
  minEntries,
  profileRequired,
}: {
  prize: string;
  description: string | null;
  end: number;
  winners: number;
  minEntries: number | null;
  profileRequired: boolean;
}) =>
  [
    `## ${ENTRY_EMOJI} ${prize}`,
    description,
    `Ends <t:${end}:R> (<t:${end}:f>)`,
    [
      `**${winners}** ${winners === 1 ? "winner" : "winners"}`,
      profileRequired && PROFILE_LINE,
      minEntries && `At least **${minEntries}** entries`,
    ]
      .filter(Boolean)
      .join(" · "),
    ENTER_LINE,
  ]
    .filter(Boolean)
    .join("\n");

const contentOf = (message: Message) => {
  const [container] = message.components;
  if (container?.type !== ComponentType.Container) return "";
  const [text] = container.components;
  return text?.type === ComponentType.TextDisplay ? text.content : "";
};

export const giveawayEnd = (message: Message) => {
  const match = contentOf(message).match(ENDS);
  return match ? Number(match[1]) : null;
};

const entrants = async (message: Message) => {
  const reaction = message.reactions.resolve(ENTRY_EMOJI);
  const ids: string[] = [];
  let after: string | undefined;
  while (reaction) {
    const users = await reaction.users.fetch({ limit: 100, after });
    ids.push(...users.filter((user) => !user.bot).map((user) => user.id));
    if (users.size < 100) break;
    after = users.lastKey();
  }
  return ids;
};

const isEligible = async (
  guild: Guild,
  id: string,
  profileRequired: boolean,
) => {
  const member = await guild.members.fetch(id).catch(() => null);
  if (!member) return false;
  if (!profileRequired) return true;
  const response = await polycordFetch(
    `/api/bot/profile-card?discordUserId=${id}`,
  );
  return response.ok;
};

const draw = async (
  message: Message<true>,
  count: number,
  exclude: string[],
) => {
  const profileRequired = contentOf(message).includes(PROFILE_LINE);
  const pool = (await entrants(message))
    .filter((id) => !exclude.includes(id))
    .sort(() => Math.random() - 0.5);
  const winners: string[] = [];
  for (const id of pool) {
    if (winners.length === count) break;
    if (await isEligible(message.guild, id, profileRequired)) winners.push(id);
  }
  return winners;
};

const announce = (message: Message, winners: string[], prize: string) =>
  message.reply({
    content: `${ENTRY_EMOJI} ${winners.map((id) => `<@${id}>`).join(" ")} won **${prize}**. Open a ticket in <#${config.channels.tickets}> to claim it.`,
    allowedMentions: { users: winners },
  });

export const finishGiveaway = async (message: Message<true>) => {
  const content = contentOf(message);
  if (!ENDS.test(content)) return;
  const prize = content.split("\n")[0].replace(`## ${ENTRY_EMOJI} `, "");
  const count = Number(content.match(/\*\*(\d+)\*\* winners?/)?.[1] ?? 1);
  const minEntries = Number(
    content.match(/At least \*\*(\d+)\*\* entries/)?.[1] ?? 0,
  );
  const entries = (await entrants(message)).length;
  const winners = entries >= minEntries ? await draw(message, count, []) : [];
  const result =
    entries < minEntries
      ? `Not enough entries (${entries} of ${minEntries}).`
      : winners.length
        ? `Winners: ${winners.map((id) => `<@${id}>`).join(" ")}`
        : "No eligible entries.";
  await message.edit(
    giveawayMessage(
      content
        .replace(ENDS, `Ended <t:${Math.floor(Date.now() / 1000)}:f>`)
        .replace(ENTER_LINE, result),
    ),
  );
  if (winners.length) await announce(message, winners, prize);
};

export const rerollGiveaway = async (message: Message<true>, count: number) => {
  const content = contentOf(message);
  const prize = content.split("\n")[0].replace(`## ${ENTRY_EMOJI} `, "");
  const previous = [...content.matchAll(/<@(\d+)>/g)].map((match) => match[1]);
  const winners = await draw(message, count, previous);
  if (winners.length) await announce(message, winners, prize);
  return winners;
};
