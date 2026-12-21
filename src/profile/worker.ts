import { parentPort } from "node:worker_threads";
import type { CardLookup } from "./lookup.js";
import { render } from "./render.js";
import { type ClockedCard, restamp } from "./stamp.js";
import { warmup } from "./warmup.js";

export type RenderRequest = {
  id: number;
  lookup: CardLookup;
  fallbackAvatarUrl?: string;
  fps?: number;
  stored?: ClockedCard;
};

export type RenderResponse =
  | ({ id: number; ok: true } & Awaited<ReturnType<typeof render>>)
  | { id: number; ok: false };

parentPort?.on("message", async (request: RenderRequest | "warm") => {
  if (request === "warm") {
    parentPort?.postMessage({ ready: await warmup() });
    return;
  }
  try {
    const result = request.stored
      ? await restamp(request.lookup, request.stored)
      : await render(request.lookup, request.fallbackAvatarUrl, request.fps);
    const bytes = Uint8Array.from(result.bytes);
    parentPort?.postMessage({ id: request.id, ok: true, ...result, bytes }, [
      bytes.buffer,
    ]);
  } catch (error) {
    console.error("Card render failed:", error);
    parentPort?.postMessage({ id: request.id, ok: false });
  }
});
