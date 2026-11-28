import { config } from "../config/env.js";
export const polycordFetch = (path) => fetch(new URL(path, config.urls.polycord), {
    headers: { Authorization: `Bearer ${config.tokens.polycord}` },
});
