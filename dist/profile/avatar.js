import sharp from "sharp";
const HOST = "cdn.discordapp.com";
const DEADLINE_MS = 700;
const MAX_BYTES = 1_500_000;
const fetchAvatar = async (url) => {
    const { protocol, hostname } = new URL(url);
    if (protocol !== "https:" || hostname !== HOST)
        return null;
    const response = await fetch(url, {
        redirect: "error",
        signal: AbortSignal.timeout(DEADLINE_MS),
    });
    if (!response.ok)
        return null;
    if (Number(response.headers.get("content-length") ?? 0) > MAX_BYTES)
        return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length > MAX_BYTES)
        return null;
    const image = sharp(bytes, { limitInputPixels: 4_000_000 });
    const { format } = await image.metadata();
    const png = format === "png" ? bytes : await image.png().toBuffer();
    return `data:image/png;base64,${png.toString("base64")}`;
};
export const loadAvatar = async (urls) => {
    for (const url of urls) {
        if (!url)
            continue;
        const avatar = await fetchAvatar(url).catch(() => null);
        if (avatar)
            return avatar;
    }
    return null;
};
