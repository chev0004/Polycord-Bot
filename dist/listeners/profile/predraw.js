import { setTimeout as delay } from "node:timers/promises";
import { config } from "../../config/env.js";
import { cardKey, hasCard, keepCards, writeCard } from "../../profile/cache.js";
import { changedProfiles, lookupProfile } from "../../profile/lookup.js";
import { cardRenderer } from "../../profile/renderer.js";
import { switches } from "../../profile/switches.js";
import { createListener } from "../../utils/builders/listenerBuilder.js";
import { errorMessage } from "../../utils/errorMessage.js";
const POLL_MS = 60_000;
const OVERLAP_MS = 2 * POLL_MS;
const PRUNE_MS = 10 * 60_000;
export const drawAhead = async (client, userId, lookup = lookupProfile) => {
    const { card } = await lookup(userId);
    if (!card)
        return false;
    const user = await client.users.fetch(userId, { force: true });
    const avatarUrl = user.displayAvatarURL({ extension: "png", size: 512 });
    while (!cardRenderer.idle)
        await delay(500);
    const key = cardKey(card, avatarUrl);
    if (await hasCard(userId, key))
        return false;
    const drawn = await cardRenderer.render(card, avatarUrl, switches.fps);
    if (drawn.avatar === "timeout")
        return false;
    await writeCard(userId, { ...drawn, key }, true);
    return true;
};
export default createListener("Card drawing", "clientReady", (client) => {
    if (!config.card.fast)
        return;
    let since = new Date(0);
    let fps = switches.fps;
    let failure = "";
    const drawChanged = async () => {
        if (!switches.cache)
            return;
        if (fps !== switches.fps) {
            fps = switches.fps;
            since = new Date(0);
        }
        const next = new Date(Date.now() - OVERLAP_MS);
        let drawn = 0;
        for (const userId of await changedProfiles(since)) {
            if (!switches.cache)
                return;
            const added = await drawAhead(client, userId).catch((error) => {
                console.error("Drawing a card ahead failed:", errorMessage(error));
                return false;
            });
            if (added)
                drawn++;
        }
        since = next;
        failure = "";
        if (drawn)
            console.log(`Cards drawn ahead: ${drawn}.`);
    };
    const prune = () => changedProfiles(new Date(0))
        .then(keepCards)
        .catch((error) => {
        console.error("Removing old cards failed:", errorMessage(error));
    });
    prune();
    setInterval(prune, PRUNE_MS);
    const run = async () => {
        await drawChanged().catch((error) => {
            const message = errorMessage(error);
            if (message !== failure)
                console.error("Listing changed cards failed:", message);
            failure = message;
        });
        setTimeout(run, POLL_MS);
    };
    run();
});
