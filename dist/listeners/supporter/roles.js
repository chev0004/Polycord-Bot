import { config } from "../../config/env.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";
import { holdsSupporterRole, isSupporterPurchase, reportAllMembers, reportPurchase, reportRecentPurchases, reportRole, } from "../../utils/supporter.js";
const logFailure = (error) => console.error("Supporter role report failed:", errorMessage(error));
export default createListener("Supporter roles", "clientReady", (client) => {
    if (!config.roles.supporter)
        return;
    client.on("guildMemberUpdate", (before, after) => {
        const held = holdsSupporterRole(after);
        if (held !== holdsSupporterRole(before)) {
            reportRole(after.id, held).catch(logFailure);
        }
    });
    client.on("guildMemberRemove", (member) => {
        if (holdsSupporterRole(member)) {
            reportRole(member.id, false).catch(logFailure);
        }
    });
    client.on("messageCreate", (message) => {
        if (isSupporterPurchase(message)) {
            reportPurchase(message).catch(logFailure);
        }
    });
    reportAllMembers(client)
        .then((count) => console.log(`Reported ${count} Supporter role holders to Polycord.`))
        .catch(logFailure);
    reportRecentPurchases(client)
        .then((count) => console.log(`Reported ${count} recent Supporter purchases to Polycord.`))
        .catch(logFailure);
});
