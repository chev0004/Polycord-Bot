import { readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { config } from "../config/env.js";

const file = join(dirname(config.card.cacheDir), "switches.json");

const saved = (): { cache?: boolean; fps?: number } => {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return {};
  }
};

export const switches = {
  trace: Boolean(config.card.timingLog),
  cache: true,
  fps: 25,
  ...saved(),
};

export const saveSwitches = async () => {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(
    file,
    JSON.stringify({ cache: switches.cache, fps: switches.fps }),
  );
};
