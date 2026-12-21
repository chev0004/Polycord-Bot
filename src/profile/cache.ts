import { createHash, randomUUID } from "node:crypto";
import {
  mkdir,
  readdir,
  readFile,
  rename,
  rm,
  stat,
  utimes,
  writeFile,
} from "node:fs/promises";
import { join } from "node:path";
import { config } from "../config/env.js";
import type { CardLookup } from "./lookup.js";
import type { Clock } from "./stamp.js";
import { switches } from "./switches.js";

type StoredCard = {
  key: string;
  extension: "png" | "webp";
  layout: string;
  targets: number;
  clock?: Clock;
};

const NEWLINE = 10;
const UNUSED_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const cardPath = (userId: string) => join(config.card.cacheDir, userId);

const rendererVersion = createHash("sha1")
  .update(
    await readFile(new URL("./card/renderer.generated.js", import.meta.url)),
  )
  .digest("hex");

export const cardKey = (lookup: CardLookup, avatarUrl: string) =>
  createHash("sha1")
    .update(
      JSON.stringify([
        rendererVersion,
        avatarUrl,
        switches.fps,
        lookup,
        [
          lookup.premiumGrantedUntil,
          lookup.discordPaidUntil,
          lookup.discordAppUntil,
        ].map((until) => Date.parse(until as string) > Date.now()),
        process.env.POLYCORD_PREMIUM_USER_IDS,
      ]),
    )
    .digest("hex");

const load = async (userId: string) => {
  const file = await readFile(cardPath(userId)).catch(() => null);
  if (!file) return null;
  const header = file.indexOf(NEWLINE);
  return {
    ...(JSON.parse(file.subarray(0, header).toString()) as StoredCard),
    bytes: file.subarray(header + 1),
  };
};

export const hasCard = async (userId: string, key: string) =>
  (await load(userId))?.key === key;

export const readCard = async (userId: string, key: string) => {
  const card = await load(userId);
  if (card?.key !== key) return null;
  const now = new Date();
  utimes(cardPath(userId), now, now).catch(() => {});
  return card;
};

export const keepCards = async (userIds: string[]) => {
  const kept = new Set(userIds);
  for (const name of await readdir(config.card.cacheDir).catch(() => [])) {
    if (!kept.has(name) && !name.endsWith(".tmp"))
      await rm(join(config.card.cacheDir, name), { force: true });
  }
};

const evict = async () => {
  const files = await Promise.all(
    (await readdir(config.card.cacheDir)).map(async (name) => {
      const { size, mtimeMs } = await stat(join(config.card.cacheDir, name));
      return { name, size, mtimeMs };
    }),
  );
  let total = files.reduce((sum, file) => sum + file.size, 0);
  for (const file of files.sort((a, b) => a.mtimeMs - b.mtimeMs)) {
    if (total <= config.card.cacheBytes) break;
    await rm(join(config.card.cacheDir, file.name), { force: true });
    total -= file.size;
  }
};

export const writeCard = async (
  userId: string,
  { bytes, ...stored }: StoredCard & { bytes: Uint8Array },
  unused = false,
) => {
  await mkdir(config.card.cacheDir, { recursive: true });
  const path = cardPath(userId);
  const partial = `${path}.${randomUUID()}.tmp`;
  await writeFile(
    partial,
    Buffer.concat([Buffer.from(`${JSON.stringify(stored)}\n`), bytes]),
  );
  if (unused) {
    const previous = await stat(path).catch(() => null);
    const used = new Date(
      Math.max(previous?.mtimeMs ?? 0, Date.now() - UNUSED_AGE_MS),
    );
    await utimes(partial, used, used);
  }
  await rename(partial, path);
  await evict();
};
