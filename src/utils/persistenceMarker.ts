import { mkdir, readFile, writeFile } from "node:fs/promises";

const markerFile = "cache/persistence-marker.json";

export const checkPersistence = async () => {
  const previous = await readFile(markerFile, "utf8").then(
    JSON.parse,
    () => null,
  );
  console.log(
    previous
      ? `Persistence marker found: written ${Math.round((Date.now() - previous.createdAt) / 60000)} min ago, start ${previous.starts + 1}.`
      : "Persistence marker not found, writing a new one.",
  );
  await mkdir("cache", { recursive: true });
  await writeFile(
    markerFile,
    JSON.stringify({
      createdAt: previous?.createdAt ?? Date.now(),
      starts: (previous?.starts ?? 0) + 1,
    }),
  );
};
