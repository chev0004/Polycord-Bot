import { loadAvatar } from "./avatar.js";
import { discordCardExtension, discordCardFromLookup, renderDiscordCardAnimation, renderDiscordCardStill, } from "./card/renderer.generated.js";
import { startTimer } from "./timing.js";
export const render = async (lookup, fallbackAvatarUrl) => {
    const phases = {};
    const measure = async (name, run) => {
        const elapsed = startTimer();
        try {
            return await run();
        }
        finally {
            phases[name] = (phases[name] ?? 0) + elapsed();
        }
    };
    const card = discordCardFromLookup(lookup, new Date());
    const extension = discordCardExtension(card);
    const elapsed = startTimer();
    const avatar = await loadAvatar([card.data.avatarUrl, fallbackAvatarUrl]);
    phases.avatar = elapsed();
    card.data.avatarUrl = avatar ?? undefined;
    const bytes = extension === "gif"
        ? await renderDiscordCardAnimation(card, measure, process.env.PROFILE_NOW_PLAYING === "marker" ? "marker" : "record")
        : await renderDiscordCardStill(card, measure);
    return {
        bytes,
        extension,
        layout: card.layout,
        targets: card.data.targets.length,
        avatar: avatar
            ? "loaded"
            : lookup.avatarUrl
                ? "timeout"
                : "missing",
        phases,
    };
};
