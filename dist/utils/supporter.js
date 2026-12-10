import { MessageType, } from "discord.js";
import { config } from "../config/env.js";
import { polycordFetch } from "./polycord.js";
const PAGE_SIZE = 100;
const report = async (event) => {
    const response = await polycordFetch("/api/bot/supporter", {
        method: "POST",
        body: JSON.stringify(event),
    });
    if (!response.ok)
        throw new Error(`Polycord returned ${response.status}`);
};
const toSubscription = (entitlement) => ({
    entitlementId: entitlement.id,
    discordUserId: entitlement.userId,
    endsAt: entitlement.endsAt?.toISOString() ?? null,
});
export const isSupporterSubscription = (entitlement) => entitlement.skuId === config.ids.supporterSku &&
    entitlement.isUserSubscription();
export const reportSubscription = (entitlement) => report({ type: "subscription", ...toSubscription(entitlement) });
export const reportRemoval = (entitlement) => report({ type: "subscription_removed", entitlementId: entitlement.id });
export const reportAllSubscriptions = async (client) => {
    const entitlements = [];
    let after;
    for (;;) {
        const page = await client.application.entitlements.fetch({
            skus: [config.ids.supporterSku],
            excludeEnded: true,
            limit: PAGE_SIZE,
            after,
            cache: false,
        });
        entitlements.push(...page.values());
        if (page.size < PAGE_SIZE)
            break;
        after = [...page.keys()].reduce((last, id) => BigInt(id) > BigInt(last) ? id : last);
    }
    const subscriptions = entitlements.filter(isSupporterSubscription);
    await report({
        type: "subscriptions",
        subscriptions: subscriptions.map(toSubscription),
    });
    return subscriptions.length;
};
export const holdsSupporterRole = (member) => member.guild.id === config.ids.guild &&
    member.roles.cache.has(config.roles.supporter);
export const isSupporterPurchase = (message) => message.type === MessageType.RoleSubscriptionPurchase &&
    message.guildId === config.ids.guild &&
    message.roleSubscriptionData?.roleSubscriptionListingId ===
        message.guild?.roles.cache.get(config.roles.supporter)?.tags
            ?.subscriptionListingId;
export const reportRole = (userId, held) => report({ type: "role", discordUserId: userId, held });
export const reportPurchase = (message) => report({
    type: "purchase",
    discordUserId: message.author.id,
    messageId: message.id,
});
export const reportAllMembers = async (client) => {
    const guild = await client.guilds.fetch(config.ids.guild);
    const role = await guild.roles.fetch(config.roles.supporter);
    if (!role)
        throw new Error("Supporter role not found");
    await guild.members.fetch();
    await report({ type: "members", discordUserIds: [...role.members.keys()] });
    return role.members.size;
};
