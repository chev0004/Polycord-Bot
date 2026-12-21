import sharp from "sharp";
import {
  discordCardFromLookup,
  renderDiscordCardClock,
} from "./card/renderer.generated.js";
import type { CardLookup } from "./lookup.js";
import { minuteOf, startTimer } from "./timing.js";

export type Clock = { minute: number; time: string; avatarUrl?: string };

export type ClockedCard = {
  bytes: Uint8Array;
  extension: "png" | "webp";
  layout: string;
  targets: number;
  clock: Clock;
};

const words = (pixels: Uint8Array | Uint8ClampedArray) =>
  new Uint32Array(pixels.buffer, pixels.byteOffset, pixels.byteLength / 4);

const replaceFirstFrame = (animation: Buffer, still: Buffer) => {
  const start = animation.indexOf("ANMF");
  const end = start + 8 + animation.readUInt32LE(start + 4);
  const image = still.subarray(
    still.toString("ascii", 12, 16) === "VP8X" ? 30 : 12,
  );
  const header = Buffer.from(animation.subarray(start, start + 24));
  header.writeUInt32LE(16 + image.length, 4);
  const replaced = Buffer.concat([
    animation.subarray(0, start),
    header,
    image,
    animation.subarray(end),
  ]);
  replaced.writeUInt32LE(replaced.length - 8, 4);
  return replaced;
};

export const restamp = async (
  lookup: CardLookup,
  { bytes, extension, layout, targets, clock }: ClockedCard,
) => {
  const now = new Date();
  const card = discordCardFromLookup(lookup, now);
  card.data.avatarUrl = clock.avatarUrl;
  const drawn = startTimer();
  const [before, after] = await Promise.all(
    [clock.time, card.data.time].map((time) =>
      renderDiscordCardClock(card, time),
    ),
  );
  const phases: Record<string, number> = { clock: drawn() };
  const encoded = startTimer();
  const saved = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const { data, info } = await sharp(saved, { page: 0 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const frame = words(data);
  const old = words(before);
  words(after).forEach((pixel, index) => {
    if (pixel !== old[index]) frame[index] = pixel;
  });
  const image = sharp(data, { raw: info });
  const stamped =
    extension === "png"
      ? await image.png().toBuffer()
      : replaceFirstFrame(
          saved,
          await image.webp({ effort: 1, lossless: true }).toBuffer(),
        );
  phases.encode = encoded();
  return {
    bytes: stamped,
    extension,
    layout,
    targets,
    avatar: "cached" as const,
    clock: {
      ...clock,
      minute: minuteOf(now.getTime()),
      time: card.data.time as string,
    },
    phases,
  };
};
