import { config } from "../config/env.js";

export const polycordFetch = (path: string) =>
  fetch(new URL(path, config.urls.polycord), {
    headers: { Authorization: `Bearer ${config.tokens.polycord}` },
  });
