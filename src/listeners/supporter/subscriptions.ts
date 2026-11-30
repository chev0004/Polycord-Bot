import type { Entitlement } from "discord.js";
import { config } from "../../config/env.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";
import {
  isSupporterSubscription,
  reportAllSubscriptions,
  reportRemoval,
  reportSubscription,
} from "../../utils/supporter.js";

const logFailure = (error: unknown) =>
  console.error("Supporter subscription report failed:", errorMessage(error));

const forward =
  (send: (entitlement: Entitlement) => Promise<void>) =>
  (entitlement: Entitlement) => {
    if (isSupporterSubscription(entitlement)) {
      send(entitlement).catch(logFailure);
    }
  };

export default createListener(
  "Supporter subscriptions",
  "clientReady",
  (client) => {
    if (!config.ids.supporterSku) return;
    const subscribed = forward(reportSubscription);
    client.on("entitlementCreate", subscribed);
    client.on("entitlementUpdate", (_, entitlement) => subscribed(entitlement));
    client.on("entitlementDelete", forward(reportRemoval));
    reportAllSubscriptions(client)
      .then((count) =>
        console.log(`Reported ${count} Supporter subscriptions to Polycord.`),
      )
      .catch(logFailure);
  },
);
