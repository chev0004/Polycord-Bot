import {
  type Client,
  type Entitlement,
  type GuildMember,
  type Message,
  MessageType,
  type PartialGuildMember,
} from "discord.js";
import { config } from "../config/env.js";
import { polycordFetch } from "./polycord.js";

const PAGE_SIZE = 100;
const PURCHASE_WINDOW_MS = 32 * 24 * 60 * 60 * 1000;

const report = async (event: object) => {
  const response = await polycordFetch("/api/bot/supporter", {
    method: "POST",
    body: JSON.stringify(event),
  });
  if (!response.ok) throw new Error(`Polycord returned ${response.status}`);
};

const toSubscription = (entitlement: Entitlement) => ({
  entitlementId: entitlement.id,
  discordUserId: entitlement.userId,
  endsAt: entitlement.endsAt?.toISOString() ?? null,
});

export const isSupporterSubscription = (entitlement: Entitlement) =>
  entitlement.skuId === config.ids.supporterSku &&
  entitlement.isUserSubscription();

export const reportSubscription = (entitlement: Entitlement) =>
  report({ type: "subscription", ...toSubscription(entitlement) });

export const reportRemoval = (entitlement: Entitlement) =>
  report({ type: "subscription_removed", entitlementId: entitlement.id });

export const reportAllSubscriptions = async (client: Client<true>) => {
  const entitlements: Entitlement[] = [];
  let after: string | undefined;
  for (;;) {
    const page = await client.application.entitlements.fetch({
      skus: [config.ids.supporterSku],
      excludeEnded: true,
      limit: PAGE_SIZE,
      after,
      cache: false,
    });
    entitlements.push(...page.values());
    if (page.size < PAGE_SIZE) break;
    after = [...page.keys()].reduce((last, id) =>
      BigInt(id) > BigInt(last) ? id : last,
    );
  }
  const subscriptions = entitlements.filter(isSupporterSubscription);
  await report({
    type: "subscriptions",
    subscriptions: subscriptions.map(toSubscription),
  });
  return subscriptions.length;
};

export const holdsSupporterRole = (member: GuildMember | PartialGuildMember) =>
  member.guild.id === config.ids.guild &&
  member.roles.cache.has(config.roles.supporter);

export const isSupporterPurchase = (message: Message) =>
  message.type === MessageType.RoleSubscriptionPurchase &&
  message.guildId === config.ids.guild &&
  message.roleSubscriptionData?.roleSubscriptionListingId ===
    message.guild?.roles.cache.get(config.roles.supporter)?.tags
      ?.subscriptionListingId;

export const reportRole = (userId: string, held: boolean) =>
  report({ type: "role", discordUserId: userId, held });

export const reportPurchase = (message: Message) =>
  report({
    type: "purchase",
    discordUserId: message.author.id,
    messageId: message.id,
  });

export const reportRecentPurchases = async (client: Client<true>) => {
  const guild = await client.guilds.fetch(config.ids.guild);
  const channel = guild.systemChannel;
  if (!channel) return 0;
  const since = Date.now() - PURCHASE_WINDOW_MS;
  const purchases: Message[] = [];
  let before: string | undefined;
  for (;;) {
    const page = await channel.messages.fetch({ limit: PAGE_SIZE, before });
    const recent = page.filter(
      (message) =>
        message.createdTimestamp >= since && isSupporterPurchase(message),
    );
    purchases.push(...recent.values());
    const oldest = page.last();
    if (!oldest || page.size < PAGE_SIZE || oldest.createdTimestamp < since) {
      break;
    }
    before = oldest.id;
  }
  await Promise.all(purchases.map(reportPurchase));
  return purchases.length;
};

export const reportAllMembers = async (client: Client<true>) => {
  const guild = await client.guilds.fetch(config.ids.guild);
  const role = await guild.roles.fetch(config.roles.supporter);
  if (!role) throw new Error("Supporter role not found");
  await guild.members.fetch();
  await report({ type: "members", discordUserIds: [...role.members.keys()] });
  return role.members.size;
};
