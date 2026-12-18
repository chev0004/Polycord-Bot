import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { brotliDecompress } from "node:zlib";
import { liftDash } from "./dash.generated.js";
const require = createRequire(import.meta.url);
const noto = fileURLToPath(new URL("../../../assets/card/noto/", import.meta.url));
const decompress = promisify(brotliDecompress);
const STYLES = {
    400: "400Regular",
    500: "500Medium",
    600: "600SemiBold",
    700: "700Bold",
    800: "800ExtraBold",
    900: "900Black",
};
const WEIGHTS = Object.keys(STYLES).map(Number);
const fontPath = (pack, family, weight, italic = false) => {
    const style = `${STYLES[weight]}${italic ? "_Italic" : ""}`;
    return join(dirname(require.resolve(`@expo-google-fonts/${pack}/package.json`)), style, `${family}_${style}.ttf`);
};
const bytes = async (path) => Uint8Array.from(await readFile(path)).buffer;
const once = (load) => {
    let loaded;
    return () => {
        loaded ??= load().catch((error) => {
            loaded = undefined;
            throw error;
        });
        return loaded;
    };
};
export const loadFigtree = once(async () => Promise.all([
    ...WEIGHTS.map((weight) => [weight, false]),
    [900, true],
].map(async ([weight, italic]) => ({
    name: "Figtree",
    weight,
    style: italic ? "italic" : "normal",
    data: liftDash(await bytes(fontPath("figtree", "Figtree", weight, italic))),
}))));
export const loadMono = once(async () => [
    {
        name: "Mono",
        weight: 700,
        style: "normal",
        data: await bytes(fontPath("roboto-mono", "RobotoMono", 700)),
    },
]);
const zen = once(async () => [
    {
        name: "Zen",
        weight: 700,
        style: "normal",
        data: await bytes(fontPath("zen-kaku-gothic-new", "ZenKakuGothicNew", 700)),
    },
]);
export const loadZen = async (text) => (text ? zen() : []);
const chinese = new Map();
export const loadChineseFonts = (families) => Promise.all([...new Set(families)]
    .filter((family) => family !== "Zen")
    .map((family) => {
    const cached = chinese.get(family) ??
        bytes(join(noto, `${family}.ttf`)).then((data) => ({
            name: family,
            weight: 700,
            style: "normal",
            data,
        }));
    chinese.set(family, cached);
    return cached;
}));
export const loadArabic = once(async () => new Map(WEIGHTS.map((weight) => [
    weight,
    fontPath("noto-sans-arabic", "NotoSansArabic", weight),
])));
const shapingFonts = new Map();
const shapingFolder = once(() => mkdtemp(join(tmpdir(), "card-shaping-")));
export const shapingFamily = (script) => script === "Tibetan" ? "Noto Serif Tibetan" : `Noto Sans ${script}`;
export const loadShapingFont = (script) => {
    const cached = shapingFonts.get(script) ??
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
