import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

type Element = Parameters<typeof satori>[0];
type Options = Parameters<typeof satori>[1];

export class ImageResponse {
  private readonly png: Promise<ArrayBuffer>;

  constructor(element: Element, options: Options) {
    this.png = satori(element, options).then((svg) => {
      const { buffer, byteOffset, byteLength } = new Resvg(svg, {
        font: { loadSystemFonts: false },
      })
        .render()
        .asPng();
      return buffer.slice(byteOffset, byteOffset + byteLength) as ArrayBuffer;
    });
  }

  arrayBuffer() {
    return this.png;
  }
}
