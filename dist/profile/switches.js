import { config } from "../config/env.js";
export const switches = {
    trace: Boolean(config.card.timingLog),
    cache: false,
    fps: 25,
};
