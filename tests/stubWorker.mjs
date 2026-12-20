import { parentPort, threadId } from "node:worker_threads";

parentPort.on("message", async (request) => {
  if (request === "warm") {
    await new Promise((resolve) => setTimeout(resolve, 300));
    parentPort.postMessage({ ready: 300 });
    return;
  }
  const wait = request.lookup.displayName === "slow" ? 10_000 : 20;
  await new Promise((resolve) => setTimeout(resolve, wait));
  parentPort.postMessage({
    id: request.id,
    ok: true,
    bytes: new Uint8Array(1),
    extension: "png",
    layout: "classic",
    targets: 1,
    avatar: "missing",
    phases: {},
    threadId,
  });
});
