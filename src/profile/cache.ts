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
  extension: "png" | "webp";
  layout: string;
  targets: number;
  clock?: Clock;
};

const NEWLINE = 10;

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

export const readCard = async (key: string) => {
  const path = join(config.card.cacheDir, key);
  const file = await readFile(path).catch(() => null);
  if (!file) return null;
  const header = file.indexOf(NEWLINE);
  const now = new Date();
  utimes(path, now, now).catch(() => {});
  return {
    ...(JSON.parse(file.subarray(0, header).toString()) as StoredCard),
    bytes: file.subarray(header + 1),
  };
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
  key: string,
  { bytes, ...stored }: StoredCard & { bytes: Uint8Array },
) => {
  await mkdir(config.card.cacheDir, { recursive: true });
  const path = join(config.card.cacheDir, key);
  const partial = `${path}.${randomUUID()}.tmp`;
  await writeFile(
    partial,
    Buffer.concat([Buffer.from(`${JSON.stringify(stored)}\n`), bytes]),
  );
  await rename(partial, path);
  await evict();
};
