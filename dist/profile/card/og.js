import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
export const rasterize = async (...args) => {
    const svg = await satori(...args);
    const { pixels } = new Resvg(svg, {
        font: { loadSystemFonts: false },
    }).render();
    for (let offset = 0; offset < pixels.length; offset += 4) {
        const alpha = pixels[offset + 3];
        if (alpha === 255 || !alpha)
            continue;
        const opacity = alpha / 255;
        for (let i = offset; i < offset + 3; i++)
            pixels[i] = Math.round(pixels[i] / opacity);
    }
    return new Uint8ClampedArray(pixels.buffer, pixels.byteOffset, pixels.length);
};
