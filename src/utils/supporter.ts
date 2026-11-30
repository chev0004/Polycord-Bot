import type { Client, Entitlement } from "discord.js";
import { config } from "../config/env.js";
import { polycordFetch } from "./polycord.js";

const PAGE_SIZE = 100;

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
