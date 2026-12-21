import { loadAvatar } from "./avatar.js";
import {
  botCardExtension,
  discordCardFromLookup,
  renderDiscordCardAnimation,
  renderDiscordCardStill,
  setDiscordCardFps,
} from "./card/renderer.generated.js";
import type { CardLookup } from "./lookup.js";
import { minuteOf, startTimer } from "./timing.js";

export const render = async (
  lookup: CardLookup,
  fallbackAvatarUrl?: string,
  fps = 25,
) => {
  setDiscordCardFps(fps);
  const phases: Record<string, number> = {};
  const measure = async <T>(name: string, run: () => Promise<T> | T) => {
    const elapsed = startTimer();
    try {
      return await run();
    } finally {
      phases[name] = (phases[name] ?? 0) + elapsed();
    }
  };
  const now = new Date();
  const card = discordCardFromLookup(lookup, now);
  const extension = botCardExtension(card) as "png" | "webp";
  const elapsed = startTimer();
  const avatar = await loadAvatar([card.data.avatarUrl, fallbackAvatarUrl]);
  phases.avatar = elapsed();
  card.data.avatarUrl = avatar ?? undefined;
  const bytes =
    extension === "webp"
      ? await renderDiscordCardAnimation(card, measure)
      : await renderDiscordCardStill(card, measure);
  return {
    bytes,
    extension,
    layout: card.layout as string,
    targets: card.data.targets.length as number,
    avatar: avatar
      ? ("loaded" as const)
      : lookup.avatarUrl
        ? ("timeout" as const)
        : ("missing" as const),
    clock: card.data.time
      ? {
          minute: minuteOf(now.getTime()),
          time: card.data.time as string,
          avatarUrl: avatar ?? undefined,
        }
      : undefined,
    phases,
  };
};
