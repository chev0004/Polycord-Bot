import { appendFile } from "node:fs/promises";
import { config } from "../config/env.js";
import { errorMessage } from "../utils/errorMessage.js";
export const record = (timing) => {
    if (!config.card.timingLog)
        return;
    appendFile(config.card.timingLog, `${JSON.stringify(timing)}\n`).catch((error) => console.error("Timing log failed:", errorMessage(error)));
};
