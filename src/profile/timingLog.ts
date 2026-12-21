import { appendFile } from "node:fs/promises";
import { config } from "../config/env.js";
import { errorMessage } from "../utils/errorMessage.js";
import { switches } from "./switches.js";

export const record = (timing: Record<string, number | string | boolean>) => {
  if (!config.card.timingLog || !switches.trace) return;
  appendFile(config.card.timingLog, `${JSON.stringify(timing)}\n`).catch(
    (error: unknown) =>
      console.error("Timing log failed:", errorMessage(error)),
  );
};
