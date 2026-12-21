import { parentPort } from "node:worker_threads";
import { render } from "./render.js";
import { restamp } from "./stamp.js";
import { warmup } from "./warmup.js";
parentPort?.on("message", async (request) => {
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
    }
    catch (error) {
        console.error("Card render failed:", error);
        parentPort?.postMessage({ id: request.id, ok: false });
    }
});
