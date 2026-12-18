import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { brotliDecompress } from "node:zlib";
import { liftDash } from "./dash.generated.js";

export type CardFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 600 | 700 | 800 | 900;
  style: "normal" | "italic";
};

const require = createRequire(import.meta.url);
const noto = fileURLToPath(
  new URL("../../../assets/card/noto/", import.meta.url),
);
const decompress = promisify(brotliDecompress);

const STYLES = {
  400: "400Regular",
  500: "500Medium",
  600: "600SemiBold",
  700: "700Bold",
  800: "800ExtraBold",
  900: "900Black",
} as const;

const WEIGHTS = Object.keys(STYLES).map(Number) as (keyof typeof STYLES)[];

const fontPath = (
  pack: string,
  family: string,
  weight: keyof typeof STYLES,
  italic = false,
) => {
  const style = `${STYLES[weight]}${italic ? "_Italic" : ""}`;
  return join(
    dirname(require.resolve(`@expo-google-fonts/${pack}/package.json`)),
    style,
    `${family}_${style}.ttf`,
  );
};

const bytes = async (path: string) =>
  Uint8Array.from(await readFile(path)).buffer;

const once = <T>(load: () => Promise<T>) => {
  let loaded: Promise<T> | undefined;
  return () => {
    loaded ??= load().catch((error) => {
      loaded = undefined;
      throw error;
    });
    return loaded;
  };
};

export const loadFigtree = once(
  async (): Promise<CardFont[]> =>
    Promise.all(
      [
        ...WEIGHTS.map((weight) => [weight, false] as const),
        [900, true] as const,
      ].map(async ([weight, italic]) => ({
        name: "Figtree",
        weight,
        style: italic ? ("italic" as const) : ("normal" as const),
        data: liftDash(
          await bytes(fontPath("figtree", "Figtree", weight, italic)),
        ),
      })),
    ),
);

export const loadMono = once(
  async (): Promise<CardFont[]> => [
    {
      name: "Mono",
      weight: 700,
      style: "normal",
      data: await bytes(fontPath("roboto-mono", "RobotoMono", 700)),
    },
  ],
);

const zen = once(
  async (): Promise<CardFont[]> => [
    {
      name: "Zen",
      weight: 700,
      style: "normal",
      data: await bytes(
        fontPath("zen-kaku-gothic-new", "ZenKakuGothicNew", 700),
      ),
    },
  ],
);

export const loadZen = async (text: string) => (text ? zen() : []);

const chinese = new Map<string, Promise<CardFont>>();

export const loadChineseFonts = (families: string[]) =>
  Promise.all(
    [...new Set(families)]
      .filter((family) => family !== "Zen")
      .map((family) => {
        const cached =
          chinese.get(family) ??
          bytes(join(noto, `${family}.ttf`)).then(
            (data): CardFont => ({
              name: family,
              weight: 700,
              style: "normal",
              data,
            }),
          );
        chinese.set(family, cached);
        return cached;
      }),
  );

export const loadArabic = once(
  async () =>
    new Map(
      WEIGHTS.map((weight) => [
        weight,
        fontPath("noto-sans-arabic", "NotoSansArabic", weight),
      ]),
    ),
);

const shapingFonts = new Map<string, Promise<string>>();
const shapingFolder = once(() => mkdtemp(join(tmpdir(), "card-shaping-")));

export const shapingFamily = (script: string) =>
  script === "Tibetan" ? "Noto Serif Tibetan" : `Noto Sans ${script}`;

export const loadShapingFont = (script: string) => {
  const cached =
    shapingFonts.get(script) ??
    Promise.all([
      readFile(join(noto, `${script}.ttf.br`)).then(decompress),
      shapingFolder(),
    ]).then(async ([data, folder]) => {
      const file = join(folder, `${script}.ttf`);
      await writeFile(file, data);
      return file;
    });
  shapingFonts.set(script, cached);
  return cached;
};
