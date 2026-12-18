import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
export class ImageResponse {
    png;
    constructor(element, options) {
        this.png = satori(element, options).then((svg) => {
            const { buffer, byteOffset, byteLength } = new Resvg(svg, {
                font: { loadSystemFonts: false },
            })
                .render()
                .asPng();
            return buffer.slice(byteOffset, byteOffset + byteLength);
        });
    }
    arrayBuffer() {
        return this.png;
    }
}
