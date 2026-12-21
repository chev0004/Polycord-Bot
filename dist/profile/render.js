import { loadAvatar } from "./avatar.js";
import { botCardExtension, discordCardFromLookup, renderDiscordCardAnimation, renderDiscordCardStill, setDiscordCardFps, } from "./card/renderer.generated.js";
import { startTimer } from "./timing.js";
export const render = async (lookup, fallbackAvatarUrl, fps = 25) => {
    setDiscordCardFps(fps);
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
    const extension = botCardExtension(card);
    const elapsed = startTimer();
    const avatar = await loadAvatar([card.data.avatarUrl, fallbackAvatarUrl]);
    phases.avatar = elapsed();
    card.data.avatarUrl = avatar ?? undefined;
    const bytes = extension === "webp"
        ? await renderDiscordCardAnimation(card, measure)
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
